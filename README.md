# Stefan Engeseth – webbplats

Statisk site med Decap CMS för redigerbart innehåll.
Ingen server, ingen databas, ingen build-process.

## Filstruktur

```
/
├── index.html          ← Startsida
├── speaking.html       ← Föreläsningar (skapa själv, se index.html som mall)
├── consulting.html
├── books.html
├── blog.html
├── contact.html
├── netlify.toml        ← Netlify-inställningar
│
├── css/
│   └── site.css        ← Global CSS (Tailwind + custom)
│
├── js/
│   ├── events.js       ← Läser events.json, renderar på sidan
│   └── testimonials.js ← Läser testimonials.json, renderar på sidan
│
├── content/
│   ├── events.json     ← Redigeras via /admin
│   ├── testimonials.json
│   └── blog/           ← En .md-fil per blogginlägg (skapas via /admin)
│
├── images/
│   └── uploads/        ← Bilder uppladdade via /admin hamnar här
│
└── admin/
    ├── index.html      ← Decap CMS (inloggning via GitHub)
    └── config.yml      ← Definierar vilka fält som finns i admin-UI:t
```

## Komma igång

### 1. GitHub
- Skapa ett nytt repo på github.com
- Ladda upp alla filer
- Ändra `repo:` i `admin/config.yml` till ditt användarnamn/repo-namn

### 2. Netlify
- Gå till netlify.com → "Add new site" → "Import from Git"
- Välj ditt GitHub-repo
- Build command: (lämna tomt)
- Publish directory: `.`
- Klicka Deploy

### 3. Netlify Identity (för CMS-inloggning)
- I Netlify: Site settings → Identity → Enable Identity
- Under Registration: ändra till "Invite only"
- Under Git Gateway: Enable Git Gateway
- Bjud in stefan@stefanengeseth.com som användare

### 4. Stefan loggar in
- Gå till stefanengeseth.com/admin
- Acceptera inbjudningsmailen, sätt lösenord
- Klart — han kan nu redigera blogg, events och citat

## Redigera innehåll (Stefan gör detta)

1. Gå till `/admin`
2. Logga in med e-post + lösenord
3. Välj Blogg, Kommande föreläsningar eller Citat
4. Redigera, klicka Spara
5. Sidan är live inom ~30 sekunder

## Lägga till fler HTML-sidor

Kopiera `index.html`, ändra innehållet.
Lägg till eventuella nya redirects i `netlify.toml`.
