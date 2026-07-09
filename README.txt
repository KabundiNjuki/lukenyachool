Lukenya Schools — Source Code

The site uses absolute paths (e.g. /assets/css/style.css), so opening
index.html directly via file:// will NOT load the CSS.

To view locally, run a simple static server from this folder:

    python3 -m http.server 8000

Then open http://localhost:8000/ in your browser.

(Any static server works: `npx serve`, `php -S localhost:8000`, etc.)
