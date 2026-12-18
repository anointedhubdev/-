import crypto from "crypto";

function validTelegram(initData){
 try{
  const token=process.env.BOT_TOKEN||"";
  const params=new URLSearchParams(initData);
  const hash=params.get("hash");params.delete("hash");
  const data=[...params.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+"="+v).join("\n");
  const secret=crypto.createHmac("sha256","WebAppData").update(token).digest();
  const check=crypto.createHmac("sha256",secret).update(data).digest("hex");
  if(check!==hash)return null;
  return JSON.parse(params.get("user")||"{}");
 }catch(e){return null}
}

export default async function handler(req,res){
 if(req.method==="POST"){
  const user=validTelegram(req.body?.initData||"");
  if(!user||String(user.id)!=="6477524671")return res.status(403).json({ok:false,error:"Only admin Telegram can access"});
  const r=await fetch("https://"+req.headers.host+"/api/webhook?action=stats&key=6477524671");
  return res.status(200).json(await r.json());
 }
 res.setHeader("Content-Type","text/html");
 return res.status(200).send(`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>ANOINTEDHUB Dashboard</title><script src="https://telegram.org/js/telegram-web-app.js"></script><style>body{font-family:Arial;background:#05081f;color:#fff;margin:0;padding:18px}.card{background:#101736;border:1px solid #245;border-radius:16px;padding:16px;margin:12px 0}h1{font-size:24px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.num{font-size:28px;font-weight:bold;color:#4fc3ff}small{color:#bcd}li{margin:8px 0;word-break:break-word}button{background:#168bff;color:#fff;border:0;border-radius:10px;padding:12px 16px;font-weight:bold}</style></head><body>
<h1>⬇️ ANOINTEDHUB Dashboard</h1><button onclick="load()">🔄 Refresh</button><div id="app">Checking your Telegram...</div>
<script>
const tg=window.Telegram.WebApp;tg.ready();tg.expand();
async function load(){
 if(!tg.initData){document.getElementById('app').innerHTML='<div class="card">🔒 Open this dashboard inside Telegram from master bot /admin</div>';return}
 const r=await fetch('/api/dashboard',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData})});
 const d=await r.json();
 if(!d.ok){document.getElementById('app').innerHTML='<div class="card">🔒 Only admin Telegram can access this dashboard</div>';return}
 const downloads=(d.users||[]).reduce((a,u)=>a+(u.downloads||0),0);
 document.getElementById('app').innerHTML=
 '<div class="grid"><div class="card"><div class="num">'+(d.users||[]).length+'</div><small>Users</small></div><div class="card"><div class="num">'+downloads+'</div><small>Downloads</small></div><div class="card"><div class="num">'+(d.clones||[]).length+'</div><small>Cloned bots</small></div><div class="card"><div class="num">'+(d.guide?'✅':'❌')+'</div><small>Guide image</small></div></div>'+
 '<div class="card"><h3>🤖 Cloned Bots</h3><ul>'+((d.clones||[]).map(c=>'<li>@'+c.username+'<br><small>Owner: '+c.ownerName+' '+c.owner+'<br>'+c.at+'</small></li>').join('')||'<li>No clone yet</li>')+'</ul></div>'+
 '<div class="card"><h3>👥 Users</h3><ul>'+((d.users||[]).slice(0,50).map(u=>'<li>'+u.name+' <small>'+u.id+'</small><br><small>Used today: '+u.used+' | Bonus: '+u.bonus+' | Downloads: '+u.downloads+'</small></li>').join('')||'<li>No user yet</li>')+'</ul></div>'+
 '<div class="card"><h3>📋 Activity</h3><ul>'+((d.activity||[]).slice(0,80).map(a=>'<li><b>'+a.type+'</b> '+a.name+' <small>'+a.uid+'</small><br><small>'+a.at+' '+a.extra+'</small></li>').join('')||'<li>No activity yet</li>')+'</ul></div>';
}
load();setInterval(load,15000);
</script></body></html>`);
}
