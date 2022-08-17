"""
Schemas
"""
from pydantic import BaseModel
from typing import Optional


class InfrastructureCreate(BaseModel):
    name: str
    capacity: int
    operational: bool
    public: bool
    operational_from_year: int
    latitude: float
    longitude: float
    type: str
    subtype: str
    email: Optional[str]
    website: Optional[str]
    telephone: Optional[str]

    class Config:
        orm_mode = True


class Infrastructure(InfrastructureCreate):
    approved: bool
