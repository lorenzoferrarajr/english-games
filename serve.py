#!/usr/bin/env python3
"""Serve the games on the local network for testing on tablets.

Like `python3 -m http.server`, but tells browsers never to cache anything, so a
normal reload on the iPad always shows the latest version of the files.

Usage:  python3 serve.py [port]           (default port: 8000)
        python3 serve.py --https [port]   (default port: 8443)
Then open the address it prints on the tablet (same Wi-Fi as this computer).

--https is needed for the microphone (speech recognition) on a tablet: browsers only
allow it on https pages or on localhost. It makes a self-signed certificate with the
`openssl` command (kept in .certs/, not committed), so the tablet warns that the
connection is not private the first time: choose "Show details" / "Advanced" and
visit the page anyway. Nothing is sent outside your network.
"""
import functools
import http.server
import os
import shutil
import socket
import ssl
import subprocess
import sys


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_head(self):
        # Ignore If-Modified-Since so the browser never gets a "304 Not Modified"
        # pointing at an old copy it kept from before.
        del self.headers["If-Modified-Since"]
        return super().send_head()


def local_ip():
    """This computer's address on the local network (no traffic is sent)."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("192.0.2.1", 80))  # reserved test address, never contacted
            return s.getsockname()[0]
    except OSError:
        return "localhost"


def certificate(root, ip):
    """A self-signed certificate for localhost and this computer's address, made once."""
    folder = os.path.join(root, ".certs")
    cert = os.path.join(folder, f"{ip}.pem")
    key = os.path.join(folder, f"{ip}.key")
    if not (os.path.exists(cert) and os.path.exists(key)):
        if not shutil.which("openssl"):
            sys.exit("--https needs the openssl command to make a certificate.")
        os.makedirs(folder, exist_ok=True)
        subprocess.run(
            ["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "825",
             "-keyout", key, "-out", cert, "-subj", "/CN=English Games (local test)",
             "-addext", f"subjectAltName=DNS:localhost,IP:127.0.0.1,IP:{ip}"],
            check=True, capture_output=True,
        )
    return cert, key


def main():
    args = sys.argv[1:]
    https = "--https" in args
    args = [a for a in args if a != "--https"]
    port = int(args[0]) if args else (8443 if https else 8000)
    root = os.path.dirname(os.path.abspath(__file__))
    ip = local_ip()
    scheme = "https" if https else "http"
    handler = functools.partial(NoCacheHandler, directory=root)
    with http.server.ThreadingHTTPServer(("0.0.0.0", port), handler) as server:
        if https:
            context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            context.load_cert_chain(*certificate(root, ip))
            server.socket = context.wrap_socket(server.socket, server_side=True)
        print(f"Serving {root} with caching turned off", flush=True)
        print(f"  on this computer: {scheme}://localhost:{port}/")
        print(f"  on the tablet:    {scheme}://{ip}:{port}/")
        if https:
            print("  (self-signed certificate: accept the browser's warning once)")
        print("Press Ctrl+C to stop.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
