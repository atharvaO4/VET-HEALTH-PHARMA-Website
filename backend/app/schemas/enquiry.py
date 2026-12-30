import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    email: str = Field(..., min_length=3, max_length=255)
    phone: str = Field(default="", max_length=50)
    company: str = Field(default="", max_length=150)
    enquiry_type: str = Field(default="General Enquiry", max_length=100)
    subject: str = Field(default="", max_length=255)
    message: str = Field(..., min_length=1, max_length=5000)


class EnquiryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    name: str
    email: str
    phone: str
    company: str
    enquiry_type: str
    subject: str
    message: str
    created_at: datetime


class EnquiryListResponse(BaseModel):
    enquiries: list[EnquiryResponse]
    total: int
