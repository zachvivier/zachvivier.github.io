# zachvivier.com

## Git

- Before editing, run `git fetch` and `git status -sb`. If `main` is behind `origin/main`, pull first so new work builds on the latest commits.
- Commit as `zachvivier <251772665+zachvivier@users.noreply.github.com>`. After each commit, check `git log -1 --format='%an <%ae>'` and fix the author before pushing if it is anything else (such as a hostname or `claude@localhost` address).

## Stylesheet cache-busting

Pages load `assets/site.css?v=<hash>`, where the hash is the first 12 characters of the file's SHA-256. After changing `site.css`, update the `?v=` value on every HTML page.

`assets/site.js` uses the same `?v=` scheme. After changing it, update its value on every HTML page too. The profile photos use an 8-character hash of their own file.

## Design

The look follows Porch, the homelab start page: warm paper, serif headings (Iowan Old Style, then Palatino and Georgia), an olive accent, soft pills and chips, and system fonts only, so the site loads no font files. Paper is the light theme and ink the dark one; the tokens are on `:root` in `site.css`. Every page repeats the same header and footer; copy them from an existing page.

- Post and page body text (`.prose`) is serif, for long reading. The rest of the interface is sans.
- The first paragraph of a post gets an olive drop cap (`.post-body`), also after an `.update` note.
- The profile photos have the avatar tile color (`--surface`) baked in as their backdrop, one per theme.

## Adding a post

1. Copy the newest post in `posts/` and change the text. Under the title, set the date and the reading time (words / 220, rounded) in the chips. Point its "Older" link at the post it replaces as newest.
2. Add its tile to `index.html` (newest six only), `posts.html`, and `search.html`.
3. Update the post count chip on `index.html`.
