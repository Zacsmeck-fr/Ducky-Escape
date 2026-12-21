import os
import threading
import webbrowser
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8000


def open_browser():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    if os.path.exists(os.path.join(current_dir, "index.html")):
        webbrowser.open(f"http://localhost:{PORT}/index.html")
    else:
        print("\n[ERROR] index.html not found in this folder!")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    threading.Thread(target=open_browser).start()

    print(f"Server started at http://localhost:{PORT}")
    print("Press Ctrl+C in the command prompt to stop it.")
    server = HTTPServer(("localhost", PORT), SimpleHTTPRequestHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
