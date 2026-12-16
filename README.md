# Home Alone: Left Behind by the Diaspora

Interactive website for the essay *The People Who Stayed: Samaritan DNA and the Babylonian Torah*.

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
