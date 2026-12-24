# Local test server with clean URLs, like GitHub Pages:  /builder -> builder.html
# Run:  python serve.py      then open http://127.0.0.1:8765
import http.server, os, socketserver, sys
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
ROOT = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def send_head(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        fs = self.translate_path(path)
        if not os.path.exists(fs) and os.path.exists(fs + '.html'):
            q = self.path[len(path):]
            self.path = path + '.html' + q
        elif not os.path.exists(fs):
            self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers()
            with open(os.path.join(ROOT, '404.html'), 'rb') as f: self.wfile.write(f.read())
            return None
        return super().send_head()
class S(socketserver.ThreadingMixIn, http.server.HTTPServer): daemon_threads = True
print(f'WallForBizz running at http://127.0.0.1:{PORT}  (Ctrl+C to stop)')
S(('127.0.0.1', PORT), H).serve_forever()
