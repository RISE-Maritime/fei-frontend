"""SQLAlchemy ORM models"""

from sqlalchemy import Column, Float, Integer, BigInteger, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from databases.backends.postgres import Record

Base = declarative_base()


class Infrastructure(
    Base
):  # pylint: disable=missing-class-docstring,too-few-public-methods
    __tablename__ = "infrastructure"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    name = Column(String(255), index=True, nullable=False, unique=True)

    capacity = Column(BigInteger, index=True, nullable=False)
    operational = Column(Boolean, index=True, nullable=False)
    public = Column(Boolean, index=True, nullable=False)
    operational_from = Column(Integer, index=True, nullable=False)

    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)

    type = Column(String(100), index=True, nullable=False)
    subtype = Column(String(100), index=True, nullable=False)

    website = Column(String(500))
    email = Column(String(50))
    telephone = Column(String(100))
