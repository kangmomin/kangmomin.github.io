import fs from 'node:fs'
import path from 'node:path'
import { build } from 'esbuild'
import { render } from './src/pages.mjs'

const out = path.resolve(process.argv[2] || 'dist')
fs.mkdirSync(out+'/assets', {recursive: true})
fs.cpSync('assets', out+'/assets',{recursive:true})
for (const id of ['black-han-sans','do-hyeon','song-myung']){
  const font='node_modules/@fontsource/'+id
  fs.copyFileSync(font+'/files/'+id+'-korean-400-normal.woff2',out+'/assets/'+id+'.woff2')
  fs.copyFileSync(font+'/LICENSE',out+'/assets/'+id+'-LICENSE.txt')
}
for (const [from,to] of Object.entries({
  'wanted-sans/fonts/webfonts/variable/complete/woff2/WantedSansVariable.woff2':'wanted.woff2',
  'wanted-sans/fonts/OFL.txt':'WantedSans-LICENSE.txt',
  'pretendard/dist/web/variable/woff2/PretendardVariable.woff2':'pretendard.woff2',
  '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2':'space.woff2',
  '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2':'mono.woff2',
  '@fontsource-variable/space-grotesk/LICENSE':'SpaceGrotesk-LICENSE.txt',
  '@fontsource/ibm-plex-mono/LICENSE':'IBM-Plex-Mono-LICENSE.txt',
  'three/LICENSE':'three-LICENSE.txt'
})) fs.copyFileSync('node_modules/'+from,out+'/assets/'+to)
for(const f of ['base','city','inside','railway','workflow']) fs.copyFileSync('src/'+f+'.css',out+'/assets/'+f+'.css')
for(const f of ['inside','city']) await build({
 entryPoints:['src/'+f+'.js'],bundle:true,minify:true,format:'iife',target:['es2020'],
 outfile:out+'/assets/'+f+'.js', legalComments:'eof'
})
// Pages does not redirect project URLs after a repository rename.
function previousAddress(route,en){
  const target='../'.repeat(route.split('/').length)+route.slice(1)+(route?'/':'')
  return `<!doctype html>
<html lang="${en?'en':'ko'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>kangmomin</title><link rel="canonical" href="https://kangmomin.github.io${route}/">
<script>
  const url=new URL('${target}'+(location.protocol==='file:'?'index.html':''),location.href)
  url.search=location.search
  url.hash=location.hash
  location.replace(url.href)
</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}index.html"></noscript>
</head><body><a href="${target}index.html">${en?'Open portfolio':'포트폴리오 열기'}</a></body></html>`
}
for (const en of [false,true]) for(const page of ['index','career','lab','studio','resume','roadmap']){
  const route=(en?'/en':'')+(page==='index'?'':'/'+page)
  const legacy=out+'/momin-city'+route
  fs.mkdirSync(out+route,{recursive:true})
  fs.writeFileSync(out+route+'/index.html',render(page,en))
  fs.mkdirSync(legacy,{recursive:true})
  fs.writeFileSync(legacy+'/index.html',previousAddress(route,en))
}
console.log('Built 12 pages and 12 redirects in '+out)
