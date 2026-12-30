from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.api.deps import get_db_session, require_admin
from app.core.email import send_enquiry_notification
from app.schemas.enquiry import EnquiryCreate, EnquiryListResponse, EnquiryResponse
from app.services.enquiry import (
    create_enquiry,
    delete_enquiry,
    get_enquiries,
    get_enquiries_count,
)

router = APIRouter()


@router.post(
    "",
    response_model=EnquiryResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit enquiry",
    description="Stores a public enquiry in the database and triggers an email notification.",
)
def submit_enquiry(
    enquiry_in: EnquiryCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db_session),
):
    enquiry = create_enquiry(db, enquiry_in)
    background_tasks.add_task(
        send_enquiry_notification,
        name=enquiry.name,
        email=enquiry.email,
        phone=enquiry.phone,
        company=enquiry.company,
        enquiry_type=enquiry.enquiry_type,
        subject=enquiry.subject,
        message=enquiry.message,
    )
    return EnquiryResponse.model_validate(enquiry)


@router.get(
    "",
    response_model=EnquiryListResponse,
    summary="List enquiries",
    description="Returns submitted enquiries ordered newest first. Admin only (auth required).",
)
def list_enquiries(
    db: Session = Depends(get_db_session),
    _admin: str = Depends(require_admin),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=200),
):
    enquiries = get_enquiries(db, skip=skip, limit=limit)
    total = get_enquiries_count(db)
    return EnquiryListResponse(
        enquiries=[EnquiryResponse.model_validate(e) for e in enquiries],
        total=total,
    )


@router.delete(
    "/{enquiry_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete enquiry",
    description="Deletes an enquiry by ID. Admin only (auth required).",
)
def delete_enquiry_endpoint(
    enquiry_id: str,
    db: Session = Depends(get_db_session),
    _admin: str = Depends(require_admin),
):
    success = delete_enquiry(db, enquiry_id)
    if not success:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Enquiry not found")
