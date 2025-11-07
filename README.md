# Future Energy Infrastructure - FRONTEND

## Development

1. Install the dependencies

```cmd
npm install
```

2. Start the React server.

```cmd
npm start
```

## Translations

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
const header = t('mainPanel.header');

// use with a default
const header2 = t('mainPanel.header', 'Det här är min rubrik');
```

New translations can be manually added in the .json files for each language, but can also be extracted

```cmd
   npm run translations
```

This will search through the code and find all uses of the translate function, and add the keys to each json file
for languages as defined in i18next-parser.config.json
Translation for new keys will be empty strings, except for in swedish if a default has been used (as above)
