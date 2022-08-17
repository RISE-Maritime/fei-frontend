"""
Future Energy Infrastructure API
"""
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from environs import Env
from databases import Database

from sqlalchemy import JSON, create_engine, text
from . import schemas
from . import models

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

    # Database setup using sqlalchemy
    models.Base.metadata.create_all(create_engine(USER_DATABASE_URL))

    # Connect with actual connection we will use from here on forwards
    await database.connect()


@app.on_event("shutdown")
async def shutdown():
    """Application shutdown"""
    await database.disconnect()

@app.get("/infrastructure/{id}")
async def get_infrastructure_by_id(id: int):
    """
    Get an infrastructure record
    """
    try:
        query = models.infrastructure_table.select().where(models.Infrastructure.id == id)
        record = await database.fetch_one(query=query)
        return dict(record)
    except Exception as e:
        return JSONResponse(status_code=406, content={"message": str(e)})

@app.get("/infrastructure")
async def get_some_infrastructure(_end: int, _order: str, _sort: str, _start: int):
    """
    Get some of the infrastructure records
    """
    
    query = models.infrastructure_table.select().order_by(text(f"{_sort} {_order}")).slice(_start, _end)
    records = [dict(row) for row in await database.fetch_all(query=query)]
    response = JSONResponse(records)
    response.headers["x-total-count"] = str(
        len(await database.fetch_all(models.infrastructure_table.select()))
    )
    return response

@app.put("/infrastructure/{id}")
async def edit_infrastructure(id: int, modifications: schemas.Infrastructure):
    """
    Edit an infrastructure record
    """
    try:
        await database.execute(
            models.infrastructure_table.update().where(models.Infrastructure.id == id).values(**modifications.dict())
        )
        query = models.infrastructure_table.select().where(models.Infrastructure.id == id)
        record = await database.fetch_one(query=query)
        return dict(record)
    except Exception as e:
        return JSONResponse(status_code=406, content={"message": str(e)})
   

@app.post("/infrastructure")
async def create_infrastructure(infrastructure: schemas.InfrastructureCreate):
    """
    Create a new infrastructure record
    """
    print(infrastructure)
    try:
        await database.execute(
            models.infrastructure_table.insert().values(**infrastructure.dict(),approved=False)
        )
        return JSONResponse(status_code=200, content={"message": "success"})
    except Exception as e:
        print(e)
        return JSONResponse(status_code=406, content={"message": str(e)})


@app.get("/approved_infrastructure")
async def get_approved_infrastructure():
    """
    Get all the approved infrastructure records
    """
    query = models.infrastructure_table.select().where(models.Infrastructure.approved)
    records = [dict(row) for row in await database.fetch_all(query=query)]
    return records
    
@app.delete("/infrastructure/{id}")
async def delete_infrastructure(id: int):
    """
    Delete an infrastructure record
    """
    try:
        query = models.infrastructure_table.delete().where(models.Infrastructure.id == id)
        await database.execute(query=query)
        return {"message":"success"}
    except Exception as e:
        return JSONResponse(status_code=406, content={"message": str(e)})
 