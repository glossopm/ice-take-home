# Royalty Processing Take-Home

## Prereqs
- Node (latest LTS)

## Run
- Server: `cd server && npm i && npm run dev`  → http://localhost:4000
- Web:    `cd web && npm i && npm run dev`    (expects `VITE_API_URL=http://localhost:4000`)

## Test
- Server: `cd server && npm test`
- Web:    `cd web && npm test`

## Notes
- Only one endpoint, only the provided dataset. No pagination, no POSTs, no persistence.
- Tailwind used purely for utilities (spacing, borders, colours).
- A11y considered: semantic `<table>`, labelled buttons, `role="alert"` for errors, `aria-live="polite"` for history, focus-visible rings.
- UK date format via `toLocaleString("en-GB")`.