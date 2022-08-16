# fei

Future Energy Infrastructure

# Develop

Open three terminals:

1. Run `uvicorn backend.main:app --reload --port 8000`

## Develop

1. Install the python requirements in a virtual environment:

```cmd

python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt -r requirements_dev.txt

# with Conda
conda create -n cn-auth python=3.8
conda activate cn-auth
pip install -r requirements.txt -r requirements_dev.txt
```

2. Install the frontend dependencies:

```cmd
npm install frontend
```

3. In different terminal windows:

   a. Start Traefik in its development configuration:

   ```
   docker-compose -f docker-compose.dev.yml up
   ```

   b. Run:

   ```cmd
   export $(xargs < .env) && uvicorn backend.main:app --reload --port 8000
   ```

   c. Start the React development server:

   ```cmd
   cd frontend
   npm start
   ```

   The API's documentation is available at `http://localhost/api/docs`
