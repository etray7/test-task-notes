# Sticky Notes

A sticky-notes board: React + TypeScript in the browser, a small Express REST API behind it.
No UI component library and no drag-and-drop library — the pointer interaction is hand-rolled.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173. One command starts both processes: the API on port 3001 and Vite on
5173, with `/api` proxied to the API. Notes live in `server/data/notes.json`, created and seeded on
first run — delete that file to reset the board. Requires Node 20.19 or newer.

| Script | Does |
| --- | --- |
| `npm run dev` | API + web dev server |
| `npm run build` | Typecheck, then build into `dist/` |
| `npm run preview` | API + the built app |
| `npm run typecheck` | `tsc --noEmit` over `src` and `server` |
| `npm run lint` | ESLint, including the import-boundary rules |

Desktop, minimum 1024x768. Verified in current Chrome.

## Features

All four required features and all four optional ones. Draw a rectangle on the board to create a
note of any size, or click for the selected preset size, or type exact W/H/X/Y in the toolbar.
Drag a note to move it, drag any of its eight handles to resize (`Shift` on a corner keeps it
square), drop it on the bin to delete. Double-click to edit text, press a note to bring it to the
front, pick one of five colours; everything persists through the REST API.

Keyboard: `Tab` to focus, arrows to move (`Shift` for 10px), `Alt`+arrows to resize, `Enter` or
`F2` to edit, `Delete` to remove, `]` / `[` to reorder, `Escape` to cancel a drag.

## Architecture

The application is split into layers by how much they know about the domain — `lib/` holds pure
reusable capabilities, `ui-kit/` domain-agnostic atoms and molecules, `services/` the HTTP transport
and one file per API domain, `features/notes/` the notes domain itself, and `templates/`, `pages/`
and `app/` only compose them — so there is no `shared` folder, and the one-way dependency flow
`app → pages → templates → features → {ui-kit, services, lib}` is enforced by ESLint import rules
instead of by convention. Within the feature the same split repeats: `model/` is the pure domain
core and may not import React or anything I/O-shaped, `api/` is the feature's only door to React
Query and maps DTOs to domain types, and `board/` and `organisms/` are where those two meet the DOM.
State has a single owner: the server is the source of truth, React Query is the only cache in front
of it — there is no client-side store — and React state is limited to transient UI concerns such as
which note is currently being edited.
