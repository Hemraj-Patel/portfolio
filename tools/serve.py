"""Local preview server for the portfolio.

Mirrors GitHub Pages' clean URLs (/about -> about.html), which a plain
`python -m http.server` doesn't do, so its nav links 404, and like
Pages answers a missing address with the site's own 404.html. Caching
is off, so every reload shows the latest edit.

Usage:  python tools/serve.py            (serves the site on port 8765)
        python tools/serve.py 9000       (another port)
Then open http://127.0.0.1:8765
"""
import functools
import http.server
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765


class Handler(http.server.SimpleHTTPRequestHandler):
    # Keep connections open and send small writes at once; without these,
    # Windows stalls each file ~200 ms and pages load in seconds.
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True

    def send_head(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and os.path.isfile(path + ".html"):
            self.path = self.path.split("?", 1)[0].split("#", 1)[0] + ".html"
        return super().send_head()

    def send_error(self, code, message=None, explain=None):
        # A missing page gets 404.html (still with status 404), as on Pages
        page = os.path.join(ROOT, "404.html")
        if code != 404 or not os.path.isfile(page):
            return super().send_error(code, message, explain)
        with open(page, "rb") as f:
            body = f.read()
        self.send_response(404, message)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


class Server(http.server.ThreadingHTTPServer):
    # The default backlog of 5 makes Windows refuse some of the parallel
    # requests a page fires on load (scripts, styles, images).
    request_queue_size = 128


if __name__ == "__main__":
    print(f"Serving {ROOT} at http://127.0.0.1:{PORT}  (Ctrl+C to stop)")
    Server(("127.0.0.1", PORT), functools.partial(Handler, directory=ROOT)).serve_forever()
