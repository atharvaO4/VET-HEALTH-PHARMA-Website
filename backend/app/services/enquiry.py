from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.enquiry import Enquiry
from app.schemas.enquiry import EnquiryCreate


def get_enquiries(db: Session, skip: int = 0, limit: int = 100) -> list[Enquiry]:
    return db.query(Enquiry).order_by(Enquiry.created_at.desc()).offset(skip).limit(limit).all()


def get_enquiries_count(db: Session) -> int:
    return db.query(func.count(Enquiry.id)).scalar() or 0


def create_enquiry(db: Session, enquiry_in: EnquiryCreate) -> Enquiry:
    enquiry = Enquiry(**enquiry_in.model_dump())
    db.add(enquiry)
    db.commit()
    db.refresh(enquiry)
    return enquiry


def delete_enquiry(db: Session, enquiry_id: str) -> bool:
    enquiry = db.query(Enquiry).filter(Enquiry.id == enquiry_id).first()
    if not enquiry:
        return False
    db.delete(enquiry)
    db.commit()
    return True
