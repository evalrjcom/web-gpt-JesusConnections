from urllib.parse import urlsplit
import re,json,sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
s=Path('atlas.js').read_text()
links=json.loads(s[s.index('[',s.index('const links')):s.index('];')+1]); assert len({tuple(r[1:3]) for r in links})==len(links)
data=json.loads(Path('passages.js').read_text().split('=',1)[1].strip().rstrip(';'))
verses={}
for line in Path(sys.argv[1]).read_text().splitlines():
 if line.isupper() and ':' not in line: book=line.title().replace('First Samuel','1 Samuel').replace('Second Samuel','2 Samuel').replace('Psalms','Psalm').replace('The Song Of Solomon','Song of Solomon')
 m=re.match(r'(\d+):(\d+): (.*)',line)
 if m: verses[book,int(m[1]),int(m[2])]=m[3]
assert all(r[1] in data and r[2] in data for r in links)
for ref,text in data.items():
 b,c,vs=re.fullmatch(r'(.+) (\d+):([\d,–]+)',ref).groups();parts=[]
 for r in vs.split(','):
  lo,*hi=map(int,r.split('–'));parts.extend(verses[b,int(c),v] for v in range(lo,(hi or [lo])[0]+1))
 assert ' '.join(parts)==text,ref
print(len(data),'source passages verified')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox'])
 for width in (360,1440):
  page=b.new_page(viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(e));page.route('http://atlas.test/**',lambda r:r.fulfill(path=str(Path(urlsplit(r.request.url).path.split('/')[-1] or 'index.html').resolve())));page.goto('http://atlas.test/')
  assert page.locator('#total').inner_text()==str(len(links))
  for v in ['Matrix','Network','Rainbow']:
   page.get_by_text(v,exact=True).click();assert page.locator('#map g').count()==len(links);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('#next').click();assert 'Page 2' in page.locator('#page').inner_text()
  page.locator('#prev').click()
  page.locator('#search').fill('ZZZunmatched');assert page.locator('.card').count()==0;page.locator('#reset').click();page.locator('#search').fill('Isaiah');page.locator('#filter').select_option('Catalog reading');page.locator('.card').first.click();assert page.locator('dialog blockquote').count()==2;page.keyboard.press('Escape');assert not page.locator('dialog').is_visible()
  page.locator('#chapter').select_option('Psalm 22')
  expected=sum(any(ref.split(':')[0]=='Psalm 22' for ref in row[1:3]) for row in links)
  assert page.locator('#map g').count()==expected
  page.locator('#evidence').select_option('Fulfillment statement')
  page.locator('.card').first.click()
  assert page.locator('.comparison section').count()==2
  url=page.url
  page.reload()
  assert page.locator('dialog').is_visible() and page.url==url
  page.get_by_role('button', name='Follow Psalm 22',exact=True).click()
  assert not page.locator('dialog').is_visible()
  assert page.locator('#map g').count()==expected
  assert not errors,errors
  print(width,'interaction and layout checks passed')
