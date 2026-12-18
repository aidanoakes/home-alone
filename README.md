# Home Alone

Interactive website for the essay *Home Alone: Samaritan DNA and the Babylonian Torah*. Live at https://aidanoakes.github.io/home-alone/

Open `index.html` in a browser to view the site.

## Editing

- **Essay text:** edit `src/draft.md` (Markdown, one paragraph per line, `## N. Title` for sections). Citations in brackets such as `(Shen et al., 2004, p.251)` become clickable automatically.
- **Layout and styling:** `src/tpl.html`.
- **Figures:** `src/fig_*.html` (the data for the charts is in the script at the bottom of `src/tpl.html`).
- **Bibliography:** the `BIB` list at the top of `src/build.py`. Only works the essay cites are shown.

Rebuild after any change:

```
python3 src/build.py src/draft.md src/tpl.html index.html
```

## Fluent UI components

The section tabs, nav buttons, Show all toggle, Previous/Next cards and Back button are Microsoft's Fluent UI Web Components (MIT), themed with the site's Firefox colours. The bundle is `src/fluent/fluent.js`, built from `src/fluent/entry.js`:

    npm i @fluentui/web-components@3.2.8 @fluentui/tokens esbuild
    npx esbuild src/fluent/entry.js --bundle --minify --format=iife --outfile=src/fluent/fluent.js

`build.py` inlines it into `index.html`.
