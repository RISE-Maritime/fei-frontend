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

--- Translations

Translations are stored in

```javascript
src / utils / translations;
```

one file for each supported language. Swedish is the main language as defined in src/i18n.ts
Additional languages can be added in that file, but also needs to be added to i18next-parser.config.json.

example usage:

```javascript
const { t } = useTranslation();

// code completion should work (ctrl+space)

// straight up use
const header = t("mainPanel.header");

// use with a default
const header2 = t("mainPanel.header", "Det här är min rubrik");
```

New translations can be manually added in the .json files for each language, but can also be extracted

```cmd
   npm run translations
```

This will search through the code and find all uses of the translate function, and add the keys to each json file
for languages as defined in i18next-parser.config.json
Translation for new keys will be empty strings, except for in swedish if a default has been used (as above)
