# Miscellaneous — Selected Work

A small, static showcase page presenting two pieces of work:

- **Closing the Loop on Low-Cost Appliances** — a published research paper (ICoRD, IISc Bengaluru)
- **Miscellaneous Work** — a creative portfolio deck (graphic design, sculpture, tape art, carbon painting, photography)

The page styling is derived from the miscellaneous PDF deck theme (dark olive-green graph background, neon-green accents, off-white headings).

## Live site

Deployed on Vercel: https://yash-miscellaneous.vercel.app

## Structure

```
site/                 # static site (deploy root on Vercel)
├── index.html
├── styles.css
└── assets/
    ├── misc/         # creative deck page images
    ├── paper/        # research paper page images
    └── *.pdf         # downloadable/viewable source PDFs
```

## Local preview

```bash
cd site
python3 -m http.server 8099
# open http://localhost:8099
```

Auto-deploys to Vercel on every push to `main`.
