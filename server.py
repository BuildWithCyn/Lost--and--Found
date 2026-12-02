import http.server
import socketserver
import os

PORT = int(os.environ.get("PORT", 8000))
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

class ThreadingHTTPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

with ThreadingHTTPServer(("0.0.0.0", PORT), Handler) as server:
    print(f"FindBack running on port {PORT}")
    server.serve_forever()
