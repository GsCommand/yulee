'use strict';
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 const origin=req.headers.origin, host=req.headers.host;
 if(!origin||!host||origin!=='https://'+host&&!(process.env.VERCEL_ENV!=='production'&&origin==='http://'+host))return res.status(403).json({error:'Origin not allowed'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'Unsupported content'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request'});}}
 if(!body||typeof body!=='object'||Array.isArray(body)||JSON.stringify(body).length>7500)return res.status(400).json({error:'Invalid request'});
 const clean=(k,n)=>typeof body[k]==='string'?body[k].trim().slice(0,n):'';
 const fields={name:clean('name',120),phone:clean('phone',30),email:clean('email',160),address:clean('address',240),service:clean('service',180),notes:clean('notes',1500),estimate:clean('estimate',120),details:clean('details',1000),source:clean('source',250)};
 if(clean('website',200)||!fields.name||!fields.address||!fields.service||fields.phone.replace(/\D/g,'').length<7||(fields.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)))return res.status(400).json({error:'Check required fields'});
 if(process.env.VERCEL_ENV!=='production'){
  // Preview test: permitted only for exact synthetic inputs. No submitted fields are transmitted.
  if(process.env.VERCEL_ENV==='preview'&&fields.name==='HydroSeal Preview Test'&&fields.phone==='555-555-0100'&&fields.address==='Preview test only'&&fields.service==='Driveway paver sealing'&&fields.notes==='NTFY end-to-end test only'){
   try{
    const result=await fetch("https://ntfy.sh/hs-quotes",{method:'POST',headers:{Title:'HydroSeal Yulee quote form TEST',Priority:'default',Cache:'no','Content-Type':'text/plain; charset=utf-8'},body:'TEST ONLY: A dummy quote submitted through the Yulee website preview reached the existing ntfy service. No customer data. Please disregard.',signal:AbortSignal.timeout(8000)});
    if(!result.ok)return res.status(502).json({error:'Test notification delivery failed'});
    return res.status(200).json({ok:true,testDelivered:true});
   }catch{return res.status(502).json({error:'Test notification delivery failed'});}
  }
  return res.status(200).json({preview:true});
 }
 const topic=process.env.NTFY_TOPIC,token=process.env.NTFY_TOKEN;
 if(!topic||!token||!/^[A-Za-z0-9_-]{1,64}$/.test(topic))return res.status(503).json({error:'Quote service temporarily unavailable'});
 const message=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n');
 try{
  const response=await fetch('https://ntfy.sh/'+encodeURIComponent(topic),{method:'POST',headers:{Authorization:'Bearer '+token,Title:'New HydroSeal quote - Yulee',Priority:'high','Content-Type':'text/plain; charset=utf-8'},body:message,signal:AbortSignal.timeout(8000)});
  if(!response.ok)return res.status(502).json({error:'Delivery failed'});
  return res.status(200).json({ok:true});
 }catch{return res.status(502).json({error:'Delivery failed'});}
};
