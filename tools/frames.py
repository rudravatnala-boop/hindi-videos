import sys, threading, os, base64
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
EP=sys.argv[2] if len(sys.argv)>2 else 'videos/dal-ka-halwa'
ROOT=Path('/home/user/hindi-videos')/EP
class L(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
ids=sys.argv[1].split(',')
out=Path(os.environ.get('OUT','/tmp/prev')); out.mkdir(parents=True,exist_ok=True)
with ThreadingHTTPServer(('127.0.0.1',0), partial(L, directory=str(ROOT))) as s:
    url=f'http://127.0.0.1:{s.server_port}/index.html'
    threading.Thread(target=s.serve_forever,daemon=True).start()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as api:
        ch=api.chromium.launch(executable_path=os.environ['CHROME_PATH'],args=['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--in-process-gpu','--disable-dev-shm-usage'])
        pg=ch.new_page(); pg.set_default_timeout(300000)
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:900], flush=True))
        pg.goto(url+'?capture')
        try: pg.wait_for_function('!!window.board', timeout=120000)
        except Exception as e: print('NOBOARD', str(e)[:200]); raise SystemExit(1)
        shots=pg.evaluate('board.shots.map(s=>({id:s.id,start:s.start,sec:s.sec,at:s.at}))')
        for sh in shots:
            if sh['id'] not in ids: continue
            ts=[float(x) for x in os.environ.get("TS","").split(",") if x] or sh["at"]
            for t in ts:
                n=min(round((sh['start']+t)*24), pg.evaluate('board.total')-1)
                (out/f"{sh['id']}-{t:.1f}.jpg").write_bytes(base64.b64decode(pg.evaluate('n=>board.frame(n)', n)))
                print('wrote', sh['id'], t, flush=True)
        ch.close()
