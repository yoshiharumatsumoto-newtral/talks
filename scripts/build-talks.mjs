import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('index.html','utf8');
const root='https://yoshiharumatsumoto-newtral.github.io/talks/';
const extract=(name)=>{const m=source.match(new RegExp('const '+name+'\\s*=\\s*([\\s\\S]*?);\\n'));if(!m)throw Error(name);return vm.runInNewContext('('+m[1]+')');};
const talks=extract('TALKS');
const slugs=vm.runInNewContext('('+source.match(/const SLUGS=(.*);/)[1]+')');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seen=new Set();
for(const t of talks){
 const slug=slugs[t.id];if(!slug||seen.has(slug)||!/^[a-z0-9-]+$/.test(slug))throw Error('Invalid slug '+t.id);seen.add(slug);
 const url=root+slug+'/', title=t.title+'｜'+t.host+'｜松本寿治 NEWTRAL.', desc=[t.copy,t.host,t.date,t.format,t.audience].join(' / ');
 const image=root+'img/'+t.cover+'.webp';
 const meta='<title>'+esc(title)+'</title>\n<meta name="description" content="'+esc(desc)+'">\n<link rel="canonical" href="'+url+'">\n<meta property="og:title" content="'+esc(title)+'">\n<meta property="og:type" content="article">\n<meta property="og:url" content="'+url+'">\n<meta property="og:description" content="'+esc(desc)+'">\n<meta property="og:image" content="'+image+'">\n<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title,description:desc,url,mainEntity:{'@type':'CreativeWork',name:t.title,dateCreated:t.date.replaceAll('.','-'),author:{'@type':'Person',name:'松本寿治'}}}).replaceAll('<','\\u003c')+'</script>';
 const body='<article id="static-talk" style="max-width:900px;margin:100px auto;padding:24px"><p>'+esc(t.hostFull)+' / '+esc(t.date)+'</p><h1>'+esc(t.title)+'</h1><p>'+esc(t.sub)+'</p><p>'+esc(t.copy)+'</p><p>'+esc(t.format)+' / '+esc(t.audience)+'</p><img style="max-width:100%" src="'+image+'" alt="'+esc(t.title)+'"><ul>'+t.stats.map(a=>'<li>'+esc(a.join(' '))+'</li>').join('')+'</ul><p>'+esc(t.kw.join(' / '))+'</p>'+(t.voices||[]).map(v=>'<p>'+esc(v)+'</p>').join('')+'<p>'+esc(t.episode||'')+'</p><p><a href="'+root+'#contact">講演・研修の相談</a> / <a href="'+root+'">実績一覧</a></p></article>';
 let page=source.replace(/<title>[\\s\\S]*?<\/title>\\s*<meta property="og:title"[^>]*>\\s*<meta property="og:type"[^>]*>\\s*<meta property="og:url"[^>]*>\\s*<meta name="description"[^>]*>/,meta).replace('<head>','<head>\n<base href="/talks/">').replace('<body>','<body>\n'+body+'\n<script>document.getElementById("static-talk").hidden=true;</script>');
 fs.mkdirSync(slug,{recursive:true});fs.writeFileSync(slug+'/index.html',page);
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[root,...talks.map(t=>root+slugs[t.id]+'/')].map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>\n');
console.log('Generated '+talks.length+' pages');
