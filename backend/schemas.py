"""
Schemas
"""
from pydantic import BaseModel
from typing import Optional


class Infrastructure(BaseModel):
    name: str
    capacity: int
    operational: bool
    public: bool
    operational_from: int
    latitude: float
    longitude: float
    type: str
    subtype: str
    email: Optional[str]
    website: Optional[str]
    telephone: Optional[str]
