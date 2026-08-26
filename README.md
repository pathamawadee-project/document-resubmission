# Single CSS + Single JavaScript Build

Structure:
- All normal pages use `css/style.css`.
- All normal pages use `js/app.js`.
- Each HTML page remains separate.
- `case-detail.html` is the renamed version of `case-detail(1).html`.
- `index.html` remains the original redirect page.

Compatibility approach:
- Each `<body>` receives only a `data-page` attribute.
- CSS from each original page is scoped by that page identifier so selectors from one page do not override another page.
- JavaScript from each original page is kept in its own guarded section inside `app.js`.
- Original function bodies are retained. Functions used by inline HTML event attributes are re-exposed on `window` so those event calls continue to work.
