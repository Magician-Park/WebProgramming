#!/bin/zsh
cd "${0:A:h}" || exit 1
python3 - <<'PY'
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import subprocess
with ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler) as server:
    url = f'http://127.0.0.1:{server.server_port}/index.html#project'
    print('펜테크 미리보기', url, '종료하려면 Control+C를 누르세요.', flush=True)
    subprocess.run(['open', url])
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
