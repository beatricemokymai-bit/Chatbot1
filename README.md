# OpenAI Chatbot

Paprastas chatbot'as naudojant OpenAI API, kurį galite naudoti per terminalą.

## Reikalavimai

- **Node.js** (su npm) - jei neturite, žiūrėkite [INSTALIAVIMAS.md](./INSTALIAVIMAS.md)
- OpenAI API raktas

## Instaliavimas

**SVARBU:** Jei matote klaidą "npm is not recognized", pirmiausia įdiekite Node.js. Detalios instrukcijos: [INSTALIAVIMAS.md](./INSTALIAVIMAS.md)

1. Įdiekite priklausomybes:
```bash
npm install
```

2. Sukurkite `.env` failą ir pridėkite savo OpenAI API raktą:
```
OPENAI_API_KEY=your_api_key_here
```

Galite nukopijuoti `.env.example` į `.env` ir įrašyti savo raktą.

## Naudojimas

### Terminalas
```bash
npm start
```
arba tiesiogiai: `node chatbot.js`

### Web (su jūsų dizainu)
1. Įdiekite priklausomybes (jei dar ne): `npm install`
2. Paleiskite serverį: `npm run web`
3. Naršyklėje atidarykite: http://localhost:3000

## Kaip naudotis

- Įveskite savo klausimą arba žinutę
- Botas atsakys
- Įveskite `exit` arba `quit` kad išeitumėte

## Funkcijos

### Web Versija
- ✅ Modernus dizainas su gradientais
- ✅ Dark mode palaikymas
- ✅ Markdown formatavimas žinučių
- ✅ Žinučių kopijavimas
- ✅ Pokalbio istorijos saugojimas (LocalStorage)
- ✅ Responsive dizainas (mobiliems įrenginiams)
- ✅ Rate limiting (apsauga nuo per daug užklausų)
- ✅ Input validacija

### Konfigūracija

Galite konfigūruoti chatbot'ą per `.env` failą:

```env
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-3.5-turbo  # arba gpt-4
TEMPERATURE=0.7
PORT=3000
MAX_MESSAGE_LENGTH=4000
MAX_HISTORY_LENGTH=20
```

## Patobulinimai

Detalūs patobulinimų pasiūlymai: [PATOBULINIMAI.md](./PATOBULINIMAI.md)

## Pastabos

- Chatbot'as naudoja GPT-3.5-turbo modelį pagal nutylėjimą
- Pokalbio istorija saugoma sesijos metu (serverio pusėje)
- Web versija taip pat saugo istoriją naršyklėje (LocalStorage)
- API raktą gausite iš https://platform.openai.com/api-keys
