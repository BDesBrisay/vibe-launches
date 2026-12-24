"""Serve dist/ at http://127.0.0.1:4391."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Server(ThreadingHTTPServer):
    # The default of 5 resets connections when several test browsers load the page at once.
    request_queue_size = 128


dist = Path(__file__).parent.parent / 'dist'
Server(('127.0.0.1', 4391), partial(SimpleHTTPRequestHandler, directory=dist)).serve_forever()
