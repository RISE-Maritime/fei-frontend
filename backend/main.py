"""
Future Energy Infrastructure API
"""
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Allows CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["x-total-count"],
)


@app.get("/")
async def root():
    return {"message": "Hello World"}


{"name": "Thing 1", "type": "hydrogen"}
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
        "capacity": 3000,
        "latitude": 57.733267973009526,
        "longitude": 11.5878216552734375,
    },
    {
        "id": 3,
        "name": "Thing 3",
        "type": "hydrogen",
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


@app.get("/infrastructure_list")
async def get_infrastructure_list(_end: int, _order: str, _sort: str, _start: int):
    """
    Get Infrastructure descriptions from the database
    """
    response = JSONResponse(dummy_infrastructure)
    response.headers["x-total-count"] = str(len(dummy_infrastructure))
    return response


@app.get("/infrastructure")
async def get_infrastructure():
    """
    Get infrastructure descriptions from the database
    """
    return JSONResponse(dummy_infrastructure)
