# 🌍 Multilingual Portfolio Website  
By **Arshpreet Singh**

Ett modernt, responsivt och flerspråkigt (EN/SV) portfolio-projekt byggt med **HTML, CSS och JavaScript**.  
Projektet laddar all text och CV-data från **separata JSON-filer**, vilket gör det enkelt att uppdatera innehållet utan att ändra koden.

---

## 🚀 Funktioner

- 🌐 **Flerspråkigt stöd (EN & SV)**
- 📁 Text och CV‐data hämtas från `en.json` / `sv.json`
- 🎨 Mörkt och ljust tema med toggle
- ⚡ JSON-driven utbildning & erfarenhet rendering
- 🎬 Animerade sektioner & typing-effekt
- 📱 Fullt responsiv design
- 🔍 Dynamisk filtrering av CV (Work / Education / All)

---

## 📂 Mappstruktur

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js          # Renderar CV, modals, scroll, UI
│   └── languages.js     # Hämtar JSON baserat på språk
├── data/
│   ├── en.json          # Engelska texter & CV-data
│   └── sv.json          # Svenska texter & CV-data
└── images/, icons/
```

---

## 🌐 Hur fungerar språksystemet?

1. Användaren klickar på EN / SV knappen
2. `languages.js` sparar språket i `localStorage`
3. Systemet laddar rätt `.json`:

```js
fetch(`/data/${currentLanguage}.json`)
```

4. `main.js` renderar om sidan med JSON-värden

⚠ **Ingen text ligger hårdkodad i HTML**, allt kommer från `.json`

---



# 📚 Svar på frågorna (max 800 ord)  
**På svenska**

---

### 1️⃣ Vad kan man utveckla med JavaScript inom frontend?

JavaScript är det viktigaste programmeringsspråket för frontend-utveckling. Med JavaScript kan man skapa allt ifrån enkla interaktiva element till avancerade applikationer i webbläsaren. Exempel:

- 🔘 Klickbara menyer, dropdowns, modaler
- ✨ Dynamiska animationer och effekter
- 🧠 Single Page Applications (SPA) där sidan uppdateras utan att laddas om
- 📡 Datahämtning från API:er (t.ex. väder, kartor, produkter)
- 🎨 Realtidsuppdatering av gränssnitt baserat på användarens val
- 📱 Responsiva komponenter och UI-bibliotek (React, Vue, Svelte)
- 🧩 Komponentbaserade gränssnitt i moderna ramverk

JavaScript gör webben **levande**, eftersom HTML bara beskriver struktur och CSS bara stil – JS står för logiken, interaktionen och all dynamik.

---

### 2️⃣ Vad är JSON och hur används det inom frontend?

**JSON (JavaScript Object Notation)** är ett lättviktigt dataformat som används för att lagra och skicka strukturerad data.

Det är idag standarden för kommunikation mellan frontend och backend, tack vare att det:

- Är enkelt att läsa & skriva
- Är språkoberoende
- Kan direkt konverteras till JavaScript-objekt

Exempel JSON:

```json
{
  "name": "Arshpreet Singh",
  "skills": ["React", "AWS", "Node.js"]
}
```

Vanliga frontend-användningar:

- 🌍 Översättningar (som i denna portfolio)
- 📄 CV-data / projekterfarenhet
- 🛒 Produktlistor i e-handel
- 📊 Data som hämtas från API:er
- 💾 Lagra inställningar i lokala filer

Frontend hämtar JSON via:

```js
fetch("/data/en.json").then(res => res.json());
```

Sedan används datan direkt i DOM-rendering.

---

### 3️⃣ Vad är HTTP och varför måste en frontendutvecklare förstå det?

**HTTP (HyperText Transfer Protocol)** är det kommunikationsprotokoll som används mellan webbläsare och servrar.

Varje gång du:

- Besöker en webbsida
- Trycker på en knapp som hämtar data
- Loggar in i en webbtjänst

…sker det via HTTP-förfrågningar.

Som frontendutvecklare är **HTTP-kunskap avgörande** eftersom man måste förstå:

#### 📌 Request-metoder
- `GET` → Hämta data
- `POST` → Skicka data
- `PUT/PATCH` → Uppdatera data
- `DELETE` → Ta bort data

#### 📌 Statuskoder
- `200 OK`
- `404 Not Found`
- `500 Server Error`

#### 📌 CORS & säkerhet
Man måste veta varför en fetch ibland blockeras (`CORS error`) och hur headers fungerar.

#### 📌 API-anrop
All modern frontend använder HTTP för att hämta data:

```js
fetch("https://api.example.com/users")
```

Utan HTTP-kunskap kan man inte bygga:

❌ login-system  
❌ API-drivna appar  
❌ dynamiska webbplatser

