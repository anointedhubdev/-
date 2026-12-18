import crypto from "crypto";
function validTelegram(initData){try{const p=new URLSearchParams(initData);const h=p.get("hash");p.delete("hash");const d=[...p.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+"="+v).join("\n");const s=crypto.createHmac("sha256","WebAppData").update(process.env.BOT_TOKEN||"").digest();const c=crypto.createHmac("sha256",s).update(d).digest("hex");return c===h?JSON.parse(p.get("user")||"{}"):null}catch(e){return null}}
let DB={users:{},refs:{},referredBy:{},waitReceipt:{},waitCloneReceipt:{},waitToken:{},pendingLink:{},clones:{},activity:[],deleteQueue:[]};
const ADMIN_ID="6477524671";
const MASTER_USER="anointedhubttdownloderbot";
const BOT_NAME="𝖠𝖭𝖮𝖨𝖭𝖳𝖤𝖣𝖧𝖴𝖡 𝖳𝖨𝖪𝖳𝖮𝖪 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖱 𝖡𝖮𝖳";
const DESC="⬇️ Paste TikTok link, get video without watermark. Free 5 per day, refer 3 to earn more.";
const CREDIT="🤖 𝖡𝖮𝖳 𝖬𝖠𝖣𝖤 𝖡𝖸 @anointedhubttdownloderbot";
const ACCOUNT={number:"6495685019",bank:"O"+"Pay",name:"ANOINTED IFECHIDERE ACHILEFU"};
const CHANNEL="@PremiumNestNG";
const BACK={text:"🔙 𝖡𝖠𝖢𝖪",callback_data:"back"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(T,m,b){try{const r=await fetch("https://api.telegram.org/bot"+T+"/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return await r.json()}catch(e){return{}}}
function isClone(T){return T!==(process.env.BOT_TOKEN||"")}
function log(type,uid,name,extra){DB.activity.unshift({type,uid:String(uid),name:name||"",extra:extra||"",at:new Date().toISOString()});DB.activity=DB.activity.slice(0,300)}
function todayNG(){return new Date(Date.now()+3600000).toISOString().slice(0,10)}
function key(T,id){return T.slice(0,10)+"_"+id}
function user(T,id,name){let k=key(T,id);if(!DB.users[k])DB.users[k]={id:String(id),name:name||"",day:todayNG(),used:0,bonus:0,paidUntil:0,downloads:0};let u=DB.users[k];if(name)u.name=name;if(u.day!==todayNG()){u.day=todayNG();u.used=0}return u}
function isPaid(u){return u.paidUntil>Date.now()}
function limit(u){return 5+u.bonus}
function left(u){return isPaid(u)?"Unlimited ♾️":Math.max(0,limit(u)-u.used)}
function accountTxt(){return "Tap to reveal 👇\n<b>Account Number:</b> <tg-spoiler>"+ACCOUNT.number+"</tg-spoiler>\n<b>Bank:</b> <tg-spoiler>"+ACCOUNT.bank+"</tg-spoiler>\n<b>Account Name:</b> <tg-spoiler>"+ACCOUNT.name+"</tg-spoiler>"}
function masterKb(){return{inline_keyboard:[
[{text:"⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣",callback_data:"dl"},{text:"👤 𝖬𝖸 𝖯𝖫𝖠𝖭",callback_data:"plan"}],
[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"},{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],
[{text:"🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳",callback_data:"clone"}]
]}}
function cloneKb(){return{inline_keyboard:[[{text:"⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣",callback_data:"dl"}]]}}
function mainTxt(name,u){return "<b>⬇️ "+BOT_NAME+"</b> ✅\n\nHi "+name+" 👋\n\n<blockquote>"+DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n\n📥 <b>𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: "+left(u)+"</b>\n👥 <b>𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: "+(DB.refs[key(process.env.BOT_TOKEN||"",u.id)]||[]).length+" / 3</b>\n💎 <b>𝖯𝗅𝖺𝗇: "+(isPaid(u)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>"}
function cloneTxt(name){return "<b>⬇️ 𝖳𝖨𝖪𝖳𝖮𝖪 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖱</b> ✅\n\nHi "+name+" 👋\n\n<blockquote>Paste TikTok link, get video without watermark.</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n\n"+CREDIT}
function planTxt(u,T){return "<b>👤 𝖬𝖸 𝖯𝖫𝖠𝖭</b>\n\n<blockquote>Free: strict 5 per day\nRefer 3 = +10 extra</blockquote>\n\n📥 𝖫𝖾𝖿𝗍: <b>"+left(u)+"</b>\n👥 𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[key(T,u.id)]||[]).length+"</b>\n💎 𝖯𝗅𝖺𝗇: <b>"+(isPaid(u)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>"}
function dlTxt(u){return "<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>"+DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(u)+"</b>\n\n⚠️ <b>Save video after download, it deletes after 2 minutes</b>"}
function cloneTxtPay(){return "<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>Pay ₦10,000 to clone this bot.\nOne time payment.\nOnly you fit use your cloned bot.</blockquote>\n\n"+accountTxt()+"\n\n<blockquote>After payment, send receipt photo here.</blockquote>"}
function instructionsTxt(){return "<b>✅ 𝖯𝖠𝖸𝖬𝖤𝖭𝖳 𝖢𝖮𝖬𝖯𝖫𝖤𝖳𝖤</b>\n\n<b>𝖭𝖮𝖶 𝖢𝖱𝖤𝖠𝖳𝖤 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳:</b>\n\n<blockquote>1. Open @BotFather\n2. Tap START\n3. Send /newbot\n4. Write your bot name\nExample: My TikTok Downloader\n5. Write your bot username, e must end with bot\nExample: MyTikTokDownloaderBot\n6. BotFather go send you token\n7. Copy the full token\n8. Come back here\n9. Paste the token here</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝗒𝗈𝗎𝗋 𝗍𝗈𝗄𝖾𝗇 𝗁𝖾𝗋𝖾 𝗇𝗈𝗐 👇</b>"}
function privateTxt(){return "<b>🔒 𝖳𝖧𝖨𝖲 𝖡𝖮𝖳 𝖨𝖲 𝖯𝖱𝖨𝖵𝖠𝖳𝖤</b>\n\n<blockquote>Only the owner can use this bot.\nUse the master bot to download, or clone your own bot.</blockquote>\n\n"+CREDIT}
function privateKb(){return{inline_keyboard:[
[{text:"⬇️ 𝖴𝖲𝖤 𝖬𝖠𝖲𝖳𝖤𝖱 𝖡𝖮𝖳",url:"https://t.me/"+MASTER_USER}],
[{text:"🤖 𝖢𝖫𝖮𝖭𝖤 𝖸𝖮𝖴𝖱 𝖮𝖶𝖭",url:"https://t.me/"+MASTER_USER+"?start=clone"}]
]}}
async function joined(T,id){if(String(id)===ADMIN_ID)return true;let r=await call(T,"getChatMember",{chat_id:CHANNEL,user_id:id});return["member","administrator","creator"].includes(r.result?.status)}
function joinKb(){return{inline_keyboard:[[{text:"🔒 channel1",url:"https://t.me/PremiumNestNG"}],[{text:"✅ 𝖨 𝖩𝖮𝖨𝖭𝖤𝖣",callback_data:"check_join"}]]}}
async function cleanDeletes(){let now=Date.now(),keep=[];for(const d of DB.deleteQueue){if(d.at<=now)await call(d.token,"deleteMessage",{chat_id:d.chatId,message_id:d.msgId});else keep.push(d)}DB.deleteQueue=keep}
async function setCommands(T,clone){await call(T,"setMyCommands",{commands:clone?[{command:"start",description:"⬇️ Start bot"},{command:"download",description:"⬇️ Download TikTok video"},{command:"tutorial",description:"🎥 Watch tutorial"}]:[{command:"start",description:"⬇️ Start bot"},{command:"download",description:"⬇️ Download TikTok video"},{command:"tutorial",description:"🎥 Watch tutorial"},{command:"plan",description:"👤 My plan and limit"}]})}
async function animate(T,chatId,msgId){const f=["⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▱▱▱▱▱▱▱▱ 20%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▰▰▱▱▱▱ 60%","✅ 𝖠𝖫𝖬𝖮𝖲𝖳 𝖱𝖤𝖠𝖣𝖸\n\n▰▰▰▰▰▰▰▰▰▰ 100%"];for(const x of f){await call(T,"editMessageText",{chat_id:chatId,message_id:msgId,text:"<b>"+x+"</b>\n\n<blockquote>"+DESC+"</blockquote>",parse_mode:"HTML"});await sleep(200)}}
async function downloadTikTok(T,chatId,uid,name,url,send,ownerId){
 let clone=isClone(T),u=user(T,uid,name),reserved=false;
 if(clone&&String(uid)!==String(ownerId)){await send(chatId,privateTxt(),privateKb());log("clone_blocked",uid,name);return}
 if(!clone&&!isPaid(u)){
  if(u.used>=limit(u)){await send(chatId,"<b>🔒 𝖥𝖱𝖤𝖤 𝖫𝖨𝖬𝖨𝖳 𝖥𝖨𝖭𝖨𝖲𝖧𝖤𝖣</b>\n\n<blockquote>Strict 5 downloads finished for today.\nRefer 3 people to earn +10, or upgrade.</blockquote>\n\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>0</b>",{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});return}
  u.used++;reserved=true;
 }
 let load=await send(chatId,"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦</b>\n\n▱▱▱▱▱▱▱▱▱▱ 0%"),loadId=load.result?.message_id;
 try{
  let anim=loadId?animate(T,chatId,loadId):Promise.resolve();
  let j=await(await fetch("https://www.tikwm.com/api/?url="+encodeURIComponent(url))).json();await anim;
  let v=j.data?.play;if(!v)throw"no";if(!v.startsWith("http"))v="https://www.tikwm.com"+v;
  u.downloads++;log(clone?"clone_download":"download",uid,name,url);
  let caption="<b>✅ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖣</b>\n\n<blockquote>"+(j.data.title||"TikTok video").slice(0,120)+"</blockquote>"+(clone?"\n\n"+CREDIT:"\n\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(u)+"</b>")+"\n\n⚠️ <b>Save this video now, it will be deleted after 2 minutes</b>";
  let sent=await call(T,"sendVideo",{chat_id:chatId,video:v,caption,parse_mode:"HTML",reply_markup:clone?cloneKb():{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]}});
  if(sent.ok&&sent.result)DB.deleteQueue.push({token:T,chatId,msgId:sent.result.message_id,at:Date.now()+120000});
  else{let s2=await send(chatId,"<b>✅ 𝖱𝖤𝖠𝖣𝖸</b>\n\n"+v+"\n\n⚠️ <b>Save now, deleted after 2 minutes</b>"+(clone?"\n\n"+CREDIT:""),clone?cloneKb():{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]});if(s2.result)DB.deleteQueue.push({token:T,chatId,msgId:s2.result.message_id,at:Date.now()+120000})}
  if(loadId)await call(T,"deleteMessage",{chat_id:chatId,message_id:loadId});
 }catch(e){
  if(reserved)u.used=Math.max(0,u.used-1);
  if(loadId)await call(T,"editMessageText",{chat_id:chatId,message_id:loadId,text:"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>Check link is TikTok and public, then try again.</blockquote>",parse_mode:"HTML",reply_markup:clone?cloneKb():{inline_keyboard:[[{text:"⬇️ 𝖳𝖱𝖸 𝖠𝖦𝖠𝖨𝖭",callback_data:"dl"}],[BACK]]}});
 }
}
export default async function handler(req,res){
try{
 const T=(req.query&&req.query.clone)||process.env.BOT_TOKEN||"";
 const ownerId=(req.query&&req.query.owner)||"";
 const clone=isClone(T);
 if(req.method==="GET"){
  await cleanDeletes();
  if(T&&!clone)await call(T,"setWebhook",{url:"https://ttdownloderbot.vercel.app/api/webhook",drop_pending_updates:false,allowed_updates:["message","callback_query"]});
  if(T)await setCommands(T,clone);
  if(req.query&&req.query.dashboard){
   res.setHeader("Content-Type","text/html");
   return res.status(200).send(`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><script src="https://telegram.org/js/telegram-web-app.js"></script><style>body{font-family:Arial;background:#05081f;color:#fff;margin:0;padding:18px}.card{background:#101736;border:1px solid #245;border-radius:16px;padding:16px;margin:12px 0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.num{font-size:28px;font-weight:bold;color:#4fc3ff}small{color:#bcd}li{margin:8px 0;word-break:break-word}button{background:#168bff;color:#fff;border:0;border-radius:10px;padding:12px 16px;font-weight:bold}</style></head><body><h1>⬇️ ANOINTEDHUB Dashboard</h1><button onclick="load()">🔄 Refresh</button><div id="app">Checking...</div><script>const tg=window.Telegram.WebApp;tg.ready();tg.expand();async function load(){if(!tg.initData){document.getElementById('app').innerHTML='<div class=card>🔒 Open inside Telegram from /admin</div>';return}const r=await fetch('/api/webhook?dashboard=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData})});const d=await r.json();if(!d.ok){document.getElementById('app').innerHTML='<div class=card>🔒 Only admin Telegram</div>';return}const dl=(d.users||[]).reduce((a,u)=>a+(u.downloads||0),0);document.getElementById('app').innerHTML='<div class=grid><div class=card><div class=num>'+d.users.length+'</div><small>Users</small></div><div class=card><div class=num>'+dl+'</div><small>Downloads</small></div><div class=card><div class=num>'+d.clones.length+'</div><small>Cloned bots</small></div><div class=card><div class=num>✅</div><small>Active</small></div></div><div class=card><h3>🤖 Cloned Bots</h3><ul>'+(d.clones.map(c=>'<li>@'+c.username+'<br><small>Owner: '+c.ownerName+' '+c.owner+'</small></li>').join('')||'<li>No clone yet</li>')+'</ul></div><div class=card><h3>👥 Users</h3><ul>'+(d.users.slice(0,50).map(u=>'<li>'+u.name+' <small>'+u.id+'</small><br><small>Used: '+u.used+' Bonus: '+u.bonus+' Downloads: '+u.downloads+'</small></li>').join('')||'<li>No user yet</li>')+'</ul></div><div class=card><h3>📋 Activity</h3><ul>'+(d.activity.slice(0,80).map(a=>'<li><b>'+a.type+'</b> '+a.name+' <small>'+a.uid+'</small><br><small>'+a.at+' '+a.extra+'</small></li>').join('')||'<li>No activity yet</li>')+'</ul></div>'}load();setInterval(load,15000)</script></body></html>`);
  }
  return res.status(200).json({ok:true,active:true,bot:MASTER_USER,token:T?"FOUND":"MISSING",clone});
 }
 if(req.method!=="POST")return res.status(200).send("ok");
 const u=req.body||{};
 if(req.query&&req.query.dashboard&&u.initData){
  const adm=validTelegram(u.initData);
  if(!adm||String(adm.id)!==ADMIN_ID)return res.status(403).json({ok:false});
  return res.status(200).json({ok:true,users:Object.values(DB.users),clones:Object.values(DB.clones),activity:DB.activity});
 }
 const send=(c,t,k)=>call(T,"sendMessage",{chat_id:c,text:t,parse_mode:"HTML",reply_markup:k});
 const edit=(c,m,t,k)=>call(T,"editMessageText",{chat_id:c,message_id:m,text:t,parse_mode:"HTML",reply_markup:k});
 const ans=(id,t)=>call(T,"answerCallbackQuery",{callback_query_id:id,text:t||""});
 const isAdmin=id=>String(id)===ADMIN_ID;
 if(u.callback_query)await ans(u.callback_query.id);
 cleanDeletes();
 if(u.message){
  const m=u.message,chatId=m.chat.id,uid=m.from.id,text=m.text||"",name=m.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(text==="/tutorial"){
   let copied=await call(T,"copyMessage",{chat_id:chatId,from_chat_id:"@anointedhubbots",message_id:749});
   if(!copied.ok)await send(chatId,"<b>🎥 𝖳𝖴𝖳𝖮𝖱𝖨𝖠𝖫</b>\n\n<blockquote>Watch tutorial here 👇</blockquote>\n\nhttps://t.me/anointedhubbots/749",clone?cloneKb():masterKb());
   return res.status(200).send("ok");
  }
  if(text==="/cancel"||text==="/menu"){DB.waitReceipt[k]=DB.waitCloneReceipt[k]=DB.waitToken[k]=false;await send(chatId,clone?cloneTxt(name):mainTxt(name,me),clone?cloneKb():masterKb());return res.status(200).send("ok")}
  if(!clone&&isAdmin(uid)&&text==="/admin"){await send(chatId,"<b>🔐 𝖠𝖣𝖬𝖨𝖭</b>\n\n👥 Users: "+Object.keys(DB.users).length+"\n🤖 Clones: "+Object.keys(DB.clones).length+"\n\n<code>/approve USER_ID</code>\n<code>/approveclone USER_ID</code>\n<code>/broadcast message</code>",{inline_keyboard:[[{text:"📊 𝖣𝖠𝖲𝖧𝖡𝖮𝖠𝖱𝖣",web_app:{url:"https://ttdownloderbot.vercel.app/api/webhook?dashboard=1"}}],[BACK]]});return res.status(200).send("ok")}
  if(!clone&&isAdmin(uid)&&text.startsWith("/broadcast")){let msg=text.replace("/broadcast","").trim();let ids=[...new Set(Object.values(DB.users).map(x=>x.id))];for(const id of ids)await send(id,"<b>📢 𝖠𝖭𝖭𝖮𝖴𝖭𝖢𝖤𝖬𝖤𝖭𝖳</b>\n\n<blockquote>"+msg+"</blockquote>",masterKb());await send(chatId,"<b>✅ 𝖡𝖱𝖮𝖠𝖣𝖢𝖠𝖲𝖳 𝖲𝖤𝖭𝖳</b>",masterKb());return res.status(200).send("ok")}
  if(!clone&&isAdmin(uid)&&text.startsWith("/approveclone")){let id=text.split(" ")[1];DB.waitToken[key(T,id)]=true;await send(id,instructionsTxt());await send(chatId,"<b>✅ 𝖢𝖫𝖮𝖭𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",masterKb());log("clone_approved",id,"");return res.status(200).send("ok")}
  if(!clone&&isAdmin(uid)&&text.startsWith("/approve")){let id=text.split(" ")[1];user(T,id).paidUntil=Date.now()+604800000;await send(id,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 ✅</b>\n\n<blockquote>Unlimited downloads for 1 week.</blockquote>",masterKb());await send(chatId,"<b>✅ 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",masterKb());log("upgrade_approved",id,"");return res.status(200).send("ok")}
  if(!clone&&DB.waitToken[k]&&text.includes(":")){
   DB.waitToken[k]=false;let token=text.trim();
   await send(chatId,"<b>🤖 𝖡𝖴𝖨𝖫𝖣𝖨𝖭𝖦 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳...</b>");
   let meBot=await call(token,"getMe",{});
   if(!meBot.ok){DB.waitToken[k]=true;await send(chatId,"<b>❌ 𝖶𝖱𝖮𝖭𝖦 𝖳𝖮𝖪𝖤𝖭</b>\n\n<blockquote>Copy full token and paste again.</blockquote>");return res.status(200).send("ok")}
   let set=await call(token,"setWebhook",{url:"https://ttdownloderbot.vercel.app/api/webhook?clone="+encodeURIComponent(token)+"&owner="+uid,allowed_updates:["message","callback_query"]});
   await setCommands(token,true);
   DB.clones[meBot.result.username]={username:meBot.result.username,owner:String(uid),ownerName:name,at:new Date().toISOString()};
   log("clone_created",uid,name,meBot.result.username);
   if(set.ok){await send(chatId,"<b>✅ 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳 𝖨𝖲 𝖫𝖨𝖵𝖤</b>\n\n👉 @"+meBot.result.username+"\n\n<blockquote>Only you fit use am. Paste TikTok link, get video.</blockquote>",masterKb());await send(ADMIN_ID,"<b>🤖 𝖭𝖤𝖶 𝖢𝖫𝖮𝖭𝖤</b>\n@"+meBot.result.username+"\nOwner: "+name+" <code>"+uid+"</code>")}
   else await send(chatId,"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖡𝖴𝖨𝖫𝖣</b>",masterKb());
   return res.status(200).send("ok");
  }
  if(!clone&&DB.waitCloneReceipt[k]&&(m.photo||text)){DB.waitCloneReceipt[k]=false;await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});log("clone_receipt",uid,name);if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>🤖 𝖢𝖫𝖮𝖭𝖤 ₦10,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approveclone "+uid+"</code>",parse_mode:"HTML"});else await send(ADMIN_ID,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 ₦10,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approveclone "+uid+"</code>");return res.status(200).send("ok")}
  if(!clone&&DB.waitReceipt[k]&&(m.photo||text)){DB.waitReceipt[k]=false;await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});log("upgrade_receipt",uid,name);if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 ₦3,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approve "+uid+"</code>",parse_mode:"HTML"});else await send(ADMIN_ID,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 ₦3,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approve "+uid+"</code>");return res.status(200).send("ok")}
  if(text==="/download"){if(clone&&String(uid)!==String(ownerId))await send(chatId,privateTxt(),privateKb());else if(!clone&&!(await joined(T,uid)))await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖢𝖧𝖠𝖭𝖭𝖤𝖫</b>",joinKb());else await send(chatId,clone?"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>Paste TikTok link now 👇</blockquote>\n\n"+CREDIT:dlTxt(me),clone?cloneKb():{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(text==="/plan"&&!clone){await send(chatId,planTxt(me,T),{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});return res.status(200).send("ok")}
  if(text.startsWith("/start")){
   setCommands(T,clone);log(clone?"clone_start":"start",uid,name);
   if(clone){if(String(uid)!==String(ownerId))await send(chatId,privateTxt(),privateKb());else await send(chatId,cloneTxt(name),cloneKb());return res.status(200).send("ok")}
   let param=text.split(" ")[1]||"";
   if(param.startsWith("ref_")){let inv=param.replace("ref_",""),invK=key(T,inv);if(String(inv)!==String(uid)&&!DB.referredBy[k]){DB.referredBy[k]=inv;DB.refs[invK]=DB.refs[invK]||[];if(!DB.refs[invK].includes(String(uid)))DB.refs[invK].push(String(uid));let c=DB.refs[invK].length;log("referral",uid,name,"inviter "+inv);if(c%3===0){user(T,inv).bonus+=10;await send(inv,"<b>🎉 3 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫𝖲!</b>\n\n<blockquote>+10 extra downloads ✅</blockquote>",masterKb())}else await send(inv,"<b>🎉 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫 "+c+"/3</b>",masterKb())}}
   if(!(await joined(T,uid))){await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖢𝖧𝖠𝖭𝖭𝖤𝖫 𝖳𝖮 𝖴𝖲𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>"+DESC+"</blockquote>",joinKb());return res.status(200).send("ok")}
   if(param==="clone"){DB.waitCloneReceipt[k]=true;await send(chatId,cloneTxtPay(),{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
   await send(chatId,mainTxt(name,me),masterKb());return res.status(200).send("ok");
  }
  if(text.includes("tiktok.com")){
   if(clone){await downloadTikTok(T,chatId,uid,name,text.trim(),send,ownerId);return res.status(200).send("ok")}
   if(!(await joined(T,uid))){DB.pendingLink[k]=text.trim();await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖢𝖧𝖠𝖭𝖭𝖤𝖫</b>",joinKb())}
   else await downloadTikTok(T,chatId,uid,name,text.trim(),send,ownerId);
   return res.status(200).send("ok");
  }
  if(text&&!text.startsWith("/")){if(clone&&String(uid)!==String(ownerId))await send(chatId,privateTxt(),privateKb());else await send(chatId,"<b>⬇️ 𝖯𝖠𝖲𝖳𝖤 𝖳𝖨𝖪𝖳𝖮𝖪 𝖫𝖨𝖭𝖪</b>",clone?cloneKb():masterKb());return res.status(200).send("ok")}
 }
 if(u.callback_query){
  const q=u.callback_query,chatId=q.message.chat.id,uid=q.from.id,data=q.data,mid=q.message.message_id,name=q.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(clone){if(String(uid)!==String(ownerId))await edit(chatId,mid,privateTxt(),privateKb());else await edit(chatId,mid,"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>Paste TikTok link now 👇</blockquote>\n\n"+CREDIT,cloneKb());return res.status(200).send("ok")}
  if(data==="check_join"){if(!(await joined(T,uid))){await send(chatId,"<b>❌ 𝖩𝖮𝖨𝖭 𝖢𝖧𝖠𝖭𝖭𝖤𝖫 𝖥𝖨𝖱𝖲𝖳</b>",joinKb())}else{await edit(chatId,mid,mainTxt(name,me),masterKb());if(DB.pendingLink[k]){let l=DB.pendingLink[k];delete DB.pendingLink[k];await downloadTikTok(T,chatId,uid,name,l,send,ownerId)}}return res.status(200).send("ok")}
  if(data==="back"){await edit(chatId,mid,mainTxt(name,me),masterKb());return res.status(200).send("ok")}
  if(data==="dl"){await edit(chatId,mid,dlTxt(me),{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(data==="plan"){await edit(chatId,mid,planTxt(me,T),{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});return res.status(200).send("ok")}
  if(data==="refer"){await edit(chatId,mid,"<b>👥 𝖱𝖤𝖥𝖤𝖱 3 = +10 𝖤𝖷𝖳𝖱𝖠</b>\n\n<code>https://t.me/"+MASTER_USER+"?start=ref_"+uid+"</code>\n\n👥 𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[k]||[]).length+"</b>",{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(data==="pay"){DB.waitReceipt[k]=true;await edit(chatId,mid,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤</b>\n\n<blockquote>₦3,000 for 1 week unlimited downloads for master bot.</blockquote>\n\n"+accountTxt()+"\n\n<blockquote>Send receipt photo here after payment.</blockquote>",{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(data==="clone"){DB.waitCloneReceipt[k]=true;await edit(chatId,mid,cloneTxtPay(),{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
 }
 return res.status(200).send("ok");
}catch(e){return res.status(200).send("ok")}
}
