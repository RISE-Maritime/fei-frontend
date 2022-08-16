"""
Future Energy Infrastructure API
"""
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from environs import Env
from databases import Database

from sqlalchemy import JSON, create_engine, text
from .models import Base, Infrastructure
from . import schemas

env = Env()
HOST = env("HOST")
USER_DATABASE_URL = env("DATABASE_URL")
ADMIN_USER_USERNAME = env("ADMIN_USERNAME", "admin")
ADMIN_USER_PASSWORD = env("ADMIN_USER_PASSWORD")

app = FastAPI()

database = Database(USER_DATABASE_URL)

# Allows CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[HOST],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["x-total-count"],
)


@app.on_event("startup")
async def startup():
    """Application startup"""

    # Database initial setup using sqlalchemy
    Base.metadata.create_all(create_engine(USER_DATABASE_URL))

    # Connect with actual connection we will use from here on forwards
    await database.connect()


@app.on_event("shutdown")
async def shutdown():
    """Application shutdown"""
    await database.disconnect()


@app.get("/")
async def root():
    return {"message": "Hello World"}


dummy_infrastructure = [
    {
        "id": 1,
        "name": "Thing 1",
        "type": "hydrogen",
        "capacity": 1000,
        "latitude": 57.75267973009526,
        "longitude": 11.5878216552734375,
    },
    {
        "id": 2,
        "name": "Thing 2",
        "type": "hydrogen",
        "public": True,
        "capacity": 3000,
        "latitude": 57.733267973009526,
        "longitude": 11.5878216552734375,
    },
    {
        "id": 3,
        "name": "Thing 3",
        "type": "hydrogen",
        "owner": "Foobar",
        "capacity": 3000,
        "latitude": 57.70267973009526,
        "longitude": 11.52378216552734375,
    },
    {
        "id": 4,
        "name": "Thing 4",
        "type": "hydrogen",
        "capacity": 3000,
        "latitude": 57.70267973009526,
        "longitude": 11.5868216552734375,
    },
]


@app.get("/infrastructure")
async def get_infrastructure_list(_end: int, _order: str, _sort: str, _start: int):
    """
    Get Infrastructure descriptions from the database
    """
    response = JSONResponse(dummy_infrastructure)
    response.headers["x-total-count"] = str(len(dummy_infrastructure))
    return response


@app.post("/infrastructure")
async def create_infrastructure(infrastructure: schemas.Infrastructure):
    try:
        """
        await database.execute(
            Infrastructure.__table__.insert().values(**infrastructure.dict())
        )
        """
        return JSONResponse(status_code=200, content={"message": "success"})
    except Exception as e:
        return JSONResponse(status_code=406, content={"message": e})


@app.get("/all_infrastructure")
async def get_infrastructure():
    """
    Get infrastructure descriptions from the database
    """
    return JSONResponse(dummy_infrastructure)
