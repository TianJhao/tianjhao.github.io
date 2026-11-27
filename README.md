# tianjhao.github.io

Personal homepage of **Jinhao Tian (田锦豪)** — a single-page static site about network engineering, routing and switching, campus network operations, and access security.

The layout follows the structure and visual language of [Zesong Yang's homepage](https://github.com/YZsZY/YZsZY.github.io): a 760px reading column, a circular portrait with contact icons, a fixed section index on wide screens, and quiet typographic section rules.

## Structure

```
tianjhao.github.io/
├── index.html           # Page content (English by default)
├── style.css            # Template stylesheet + site additions
├── script.js            # Theme, language switch, section index
├── assets/
│   ├── avatar.png       # Portrait, used exactly as supplied
│   ├── favicon.png      # JHT monogram
│   ├── resume.pdf       # CV download (contact icon)
│   └── icons/           # University emblem used on every experience card
└── README.md
```

## Sections

| Section | Content |
| --- | --- |
| Intro | Name, portrait, contact icons (email, phone, GitHub, CV), bio, interest tags |
| Education | B.Eng. in Network Engineering, Gansu Minzu Normal University, 2023–2027, core coursework |
| Experience | Network Operations Intern, Academic Affairs assistant, student association, degree |
| Skills | Routing & switching, network operations, access security, Linux & office tools |
| Honors | Challenge Cup, computing competition, mathematics competition, provincial CTF |
| Certificates | CET-4, Putonghua 2A, NCRE Level 3 |

## Behaviour

- **Language** — the page opens in English; the pill at the top right switches every string (body text, section index, `aria-label`s, `<title>` and meta description) to Chinese and back. The choice is stored in `localStorage` under `lang`, and `<html lang>` follows it.
- **Theme** — follows the system preference on first visit, then remembers the choice in `localStorage` under `theme`; the switch sits with the contact icons.
- **Section index** — the fixed `Contents` column appears only when the main content is on screen, and is hidden below 1340px so it never overlaps the reading column.
- **Responsive** — below 560px the layout stacks and centres, exactly as the source template does.
- **No build step** — plain HTML, CSS and JavaScript; Lato and LXGW WenKai TC come from Google Fonts with system fallbacks.

## Preview locally

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
# http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a public repository named `tianjhao.github.io`.
2. Push this folder to `main`.
3. In **Settings → Pages**, choose `Deploy from a branch` → `main` / `root`.
4. The site appears at `https://tianjhao.github.io`.

```bash
git init
git add .
git commit -m "feat: personal homepage"
git branch -M main
git remote add origin https://github.com/TianJhao/tianjhao.github.io.git
git push -u origin main
```

## Editing

| What | Where |
| --- | --- |
| Bio, portrait, contact links | `index.html` → `#about` |
| Education & coursework | `#education` |
| Experience cards | `#experience` → `.exp-grid` |
| Skills | `#skills` → `.skill-list` |
| Honors & certificates | `#honors`, `#certificates` |
| English copy | `script.js` → `STRINGS.en` (and the HTML fallback text) |
| Chinese copy | `script.js` → `STRINGS.zh` |
| Colours and type scale | `style.css` → `:root` and `[data-theme="dark"]` |
| CV file | replace `assets/resume.pdf` |

The e-mail address and phone number are taken from the CV; remove them from `index.html` if the site should not publish them.

