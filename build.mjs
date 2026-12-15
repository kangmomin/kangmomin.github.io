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
for (const en of [false,true]) for(const page of ['index','career','lab','studio','resume','roadmap']){
  const dir = out+(en?'/en':'')+(page==='index'?'':'/'+page)
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+'/index.html',render(page,en))
}
console.log('Built 12 pages in '+out)
