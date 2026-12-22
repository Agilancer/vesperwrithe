"""Serve the game locally:  python tools/serve.py [port] [--lan]   then open http://localhost:8410"""
import http.server, os, socket, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
port = int(next((a for a in sys.argv[1:] if a.isdigit()), 8410)); host = '0.0.0.0' if '--lan' in sys.argv else '127.0.0.1'
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version, timeout = 'HTTP/1.1', 30   # one connection for many files: a socket a file runs Windows out of ports when many browsers film at once
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
if host == '0.0.0.0':
    try: s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(('8.8.8.8', 80)); print(f'On your phone: http://{s.getsockname()[0]}:{port}')
    except OSError: pass
class S(http.server.ThreadingHTTPServer): request_queue_size = 128
print(f'http://localhost:{port}'); S((host, port), H).serve_forever()
