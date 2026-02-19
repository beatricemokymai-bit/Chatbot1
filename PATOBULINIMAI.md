# Chatbot Patobulinimų Rekomendacijos

## 🔒 Saugumas ir Patikimumas

### 1. Rate Limiting
- Apsauga nuo per daug užklausų
- Apriboti užklausas pagal IP arba sesiją
- Rekomendacija: `express-rate-limit`

### 2. Input Validation
- Maksimalus žinutės ilgis (pvz. 4000 simbolių)
- XSS apsauga (jau yra escapeHtml, bet galima patobulinti)
- SQL injection apsauga (jei naudosite DB)

### 3. CORS Konfigūracija
- Apriboti, kas gali kreiptis į API
- Rekomendacija: `cors` middleware

### 4. Sesijų Valdymas
- Automatinis sesijų išvalymas po tam tikro laiko
- Memory leak prevencija

## 🎨 UX/UI Patobulinimai

### 1. Responsive Dizainas
- Mobiliųjų įrenginių palaikymas
- Media queries CSS

### 2. Dark Mode
- Tamsus režimas
- LocalStorage saugojimas

### 3. Markdown Palaikymas
- Formatavimas žinučių (bold, italic, code blocks)
- Rekomendacija: `marked` arba `markdown-it`

### 4. Žinučių Funkcijos
- Kopijuoti žinutę
- Ištrinti žinutę
- Redaguoti žinutę (paskutinę)

### 5. Garsiniai Signalai
- Garsas gavus atsakymą
- Garsas klaidos atveju

### 6. Auto-scroll Patobulinimai
- Smooth scroll
- Scroll to bottom tik jei vartotojas apačioje

## ⚡ Funkcionalumas

### 1. Streaming Atsakymai
- Real-time atsakymo rodymas (kaip ChatGPT)
- Geresnė naudotojo patirtis
- Rekomendacija: Server-Sent Events (SSE) arba WebSocket

### 2. Istorijos Saugojimas
- LocalStorage žinučių saugojimas
- Pokalbio atkūrimas po puslapio perkrovimo

### 3. Modelio Pasirinkimas
- GPT-3.5 vs GPT-4 pasirinkimas
- Skirtingi modeliai skirtingoms užduotims

### 4. System Prompt Konfigūracija
- Galimybė keisti bot'o elgesį
- Skirtingi asistentai (pvz. "Programuotojas", "Mokytojas")

### 5. Istorijos Limitavimas
- Apriboti pokalbio ilgį (pvz. paskutinės 20 žinučių)
- Sumažina API kaštus

### 6. Error Retry
- Automatinis bandymas pakartoti po klaidos
- Max retry limitas

## 📊 Produktyvumas

### 1. Caching
- Cache dažnai užklausiamų klausimų atsakymus
- Sumažina API kvietimus

### 2. Debouncing
- Debounce žinučių siuntimą (jei vartotojas greitai rašo)

### 3. Compression
- Gzip compression serverio pusėje
- Sumažina duomenų kiekį

## 🆕 Papildomos Funkcijos

### 1. Export Pokalbio
- Eksportuoti pokalbį kaip TXT arba JSON
- Dalintis pokalbiu

### 2. Žinučių Paieška
- Ieškoti teksto pokalbyje
- Ctrl+F funkcionalumas

### 3. Keli Pokalbiai
- Keli atskiri pokalbiai
- Pokalbių sąrašas

### 4. Failų Įkėlimas
- Įkelti failus ir analizuoti
- Pvz. PDF, TXT failų analizė

### 5. Komandos
- Specialios komandos (pvz. `/clear`, `/help`, `/model`)
- Greitesnė navigacija

## 🔧 Techniniai Patobulinimai

### 1. Error Logging
- Winston arba Pino logging
- Klaidų sekimas

### 2. Monitoring
- Health check endpoint
- Performance monitoring

### 3. Testing
- Unit testai
- Integration testai

### 4. Docker
- Docker container
- Lengvesnis deployment

### 5. Environment Variables
- Daugiau konfigūracijos per .env
- Pvz. PORT, MODEL, MAX_TOKENS

## 📝 Dokumentacija

### 1. API Dokumentacija
- Swagger/OpenAPI dokumentacija
- Endpoint'ai dokumentuoti

### 2. Code Comments
- Daugiau komentarų kode
- JSDoc dokumentacija
