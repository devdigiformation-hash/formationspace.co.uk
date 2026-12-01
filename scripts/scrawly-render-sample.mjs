import {launchChromium,SITE} from './seo-runtime.mjs';
import fs from 'node:fs';
const b=await launchChromium(),rows=[];
for(const path of ['/','/faq','/id-verification','/uk-services/uk-ltd-formation','/usa-services/us-llc-formation','/software-development','/contact','/blog']){
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>new URL(r.request().url()).origin===SITE&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());
 try{const res=await p.goto(SITE+path,{waitUntil:'domcontentloaded',timeout:20000});await p.waitForFunction(()=>(document.querySelector('main')?.innerText||'').trim().split(/\s+/).length>80,null,{timeout:10000}).catch(()=>{});rows.push({path,status:res.status(),errors,...await p.evaluate(()=>({h1:[...document.querySelectorAll('h1')].map(x=>x.textContent.trim()),words:(document.querySelector('main')?.innerText||'').trim().split(/\s+/).filter(Boolean).length,faqDisclosures:document.querySelectorAll('main details').length,faqSchema:[...document.querySelectorAll('script[type="application/ld+json"]')].some(x=>x.textContent.includes('FAQPage'))}))});}catch(e){rows.push({path,error:e.message,errors});}await p.close();
}
await b.close();fs.writeFileSync(process.argv[2],JSON.stringify({at:new Date().toISOString(),rows},null,2));


