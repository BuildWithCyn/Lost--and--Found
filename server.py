import http.server
import socketserver
import os
import sys

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

if __name__ == '__main__':
    # Try PORT or fallback
    for p in [8000, 8080, 5000, 3000]:
        try:
            with socketserver.TCPServer(("", p), Handler) as httpd:
                print(f"FindBack Web App running at http://localhost:{p}")
                sys.stdout.flush()
                httpd.serve_forever()
        except OSError:
            continue
