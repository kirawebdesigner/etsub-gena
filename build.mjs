import {build} from 'esbuild'
import {mkdir,copyFile} from 'node:fs/promises'
await mkdir('public',{recursive:true})
for(const name of ['index.html','style.css','mark.svg','three-LICENSE'])await copyFile('web/'+name,'public/'+name)
await build({entryPoints:['web/app.js','web/island.js'],external:['/island.js'],bundle:true,minify:true,outdir:'public',format:'esm',target:'es2022'})
for(const f of ['dm-sans','cormorant-garamond']){
 for(const type of f==='dm-sans'?['normal']:['normal','italic']){
  await copyFile('node_modules/@fontsource-variable/'+f+'/files/'+f+'-latin-wght-'+type+'.woff2','public/'+f+'-'+type+'.woff2')
 }
 await copyFile('node_modules/@fontsource-variable/'+f+'/LICENSE','public/'+f+'-license.txt')
}
await copyFile('node_modules/@fontsource/noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-400-normal.woff2','public/am.woff2')
await copyFile('node_modules/@fontsource/noto-sans-ethiopic/LICENSE','public/am-license.txt')

if (process.env.VERCEL_ENV === 'production') {
 const {list}=await import('@vercel/blob')
 const {run}=await import('./lib/celebration.js')
 const store={async all(prefix){const {blobs}=await list({prefix,limit:1000});return blobs}}
 if(!process.env.JAMI_TOKEN?.trim())throw Error('Missing Jami configuration')
 const {blobs,hasMore}=await list({prefix:'etsub-2027/',limit:2})
 if(!hasMore && blobs.length===1 && /^etsub-2027\/[0-9a-f-]+\.bin$/.test(blobs[0].pathname) && +new Date(blobs[0].uploadedAt)<1798393543489){
  const {del}=await import('@vercel/blob')
  await del(blobs[0].url)
  console.log('Removed single pre-widget test gift')
 }
 const room=await run({op:'room',invite:process.env.GENA_FAMILY},store,process.env)
 if(room.status!==200 || !['GENA_OWNER_DIGEST','GENA_SEAL_KEY'].every(k=>/^[0-9a-f]{64}$/.test(process.env[k])))throw Error('Check production configuration')
 console.log('Guest access verified. Gift count:',room.data.gifts.length)
}
