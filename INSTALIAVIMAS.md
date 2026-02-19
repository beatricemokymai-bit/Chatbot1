# Instaliavimo instrukcijos

## 1. Įdiekite Node.js

**Node.js nėra įdiegtas jūsų sistemoje.** Reikia jį įdiegti:

### Žingsniai:

1. **Atsidarykite naršyklę** ir nueikite į: https://nodejs.org/

2. **Parsisiųskite LTS versiją** (Recommended for most users)
   - Spauskite didelį žalią mygtuką "Download Node.js (LTS)"
   - Bus parsisiųstas failas pvz. `node-v20.x.x-x64.msi`

3. **Paleiskite installerį:**
   - Dvigubai spustelėkite parsisiųstą `.msi` failą
   - Spauskite "Next" visuose languose
   - **SVARBU:** Patikrinkite, kad pažymėta "Automatically install the necessary tools" arba "Add to PATH"
   - Spauskite "Install" ir palaukite kol įdiegs
   - Spauskite "Finish"

4. **Uždarykite VISUS terminalo langus** (Cursor terminalus, PowerShell, Command Prompt)

5. **Atidarykite naują terminalą** Cursor'e:
   - Spauskite `Ctrl + Shift + `` (backtick) arba Terminal → New Terminal

6. **Patikrinkite ar veikia:**
   ```powershell
   node -v
   npm -v
   ```
   
   Turėtumėte matyti versijų numerius, pvz.:
   ```
   v20.11.0
   10.2.4
   ```

## 2. Įdiekite projekto priklausomybes

Kai Node.js įdiegtas, projekto kataloge vykdykite:

```powershell
npm install
```

## 3. Sukurkite .env failą

Sukurkite `.env` failą projekto kataloge su savo OpenAI API raktu:

```
OPENAI_API_KEY=sk-proj-your-actual-api-key-here
```

**Kaip gauti API raktą:**
1. Eikite į https://platform.openai.com/api-keys
2. Prisijunkite prie savo OpenAI paskyros
3. Spauskite "Create new secret key"
4. Nukopijuokite raktą ir įdėkite į `.env` failą

## 4. Paleiskite chatbot'ą

```powershell
npm start
```

arba

```powershell
node chatbot.js
```

## Problema vis dar egzistuoja?

Jei po Node.js įdiegimo `npm` vis dar nerandamas:

1. **Patikrinkite PATH kintamąjį:**
   - Windows → "Environment Variables"
   - Patikrinkite ar yra `C:\Program Files\nodejs\` arba `C:\Users\YourName\AppData\Roaming\npm`
   - Jei nėra - pridėkite

2. **Arba perinstaliuokite Node.js** su "Add to PATH" opcija

3. **Uždarykite VISUS terminalus** ir atidarykite naują

## Alternatyva: Naudokite npx (jei npm veikia)

Jei npm veikia, bet `npm install` neveikia, bandykite:

```powershell
npx --yes openai
```
