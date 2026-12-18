let DB={users:{},refs:{},referredBy:{},settings:{},waitSupport:{},waitReceipt:{},waitCloneReceipt:{},waitToken:{},pendingLink:{},deleteQueue:[]};
const ADMIN_ID="6477524671";
const BOT_USER="anointedhubttdownloderbot";
const BOT_NAME="𝖠𝖭𝖮𝖨𝖭𝖳𝖤𝖣𝖧𝖴𝖡 𝖳𝖨𝖪𝖳𝖮𝖪 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖱 𝖡𝖮𝖳";
const BOT_DESC="⬇️ Paste TikTok link, get video without watermark. Free 5 per day, refer 3 to earn more.";
const CREDIT="🤖 𝖡𝖮𝖳 𝖬𝖠𝖣𝖤 𝖡𝖸 @anointedhubttdownloderbot";
const MAIN_ACCOUNT={number:"6495685019",bank:"【entity-OPay¦canonical_name=OPay】",name:"ANOINTED IFECHIDERE ACHILEFU"};
const BACK={text:"🔙 𝖡𝖠𝖢𝖪",callback_data:"back"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(T,m,b){try{const r=await fetch("https://api.telegram.org/bot"+T+"/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return await r.json()}catch(e){return{}}}
function isClone(T){return T!==(process.env.BOT_TOKEN||"")}
function settings(T,owner){let k=T.slice(0,15);if(!DB.settings[k])DB.settings[k]=isClone(T)?{owner:String(owner||""),channels:[],account:null}:{owner:ADMIN_ID,channels:["@PremiumNestNG"],account:MAIN_ACCOUNT};if(owner&&isClone(T)&&!DB.settings[k].owner)DB.settings[k].owner=String(owner);return DB.settings[k]}
function kb(T,S){
 let supportBtn={text:"🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳",callback_data:"support"};
 let rows=[
 [{text:"⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣",callback_data:"dl"},{text:"👤 𝖬𝖸 𝖯𝖫𝖠𝖭",callback_data:"plan"}],
 [{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"},{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}]
 ];
 if(isClone(T))rows.push([supportBtn]);
 else rows.push([{text:"🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳",callback_data:"clone"},supportBtn]);
 return{inline_keyboard:rows};
}
function accountTxt(a){if(!a)return "<blockquote>Admin has not set bank details yet. Tap SUPPORT.</blockquote>";return "Tap to reveal 👇\n<b>Account Number:</b> <tg-spoiler>"+a.number+"</tg-spoiler>\n<b>Bank:</b> <tg-spoiler>"+a.bank+"</tg-spoiler>\n<b>Account Name:</b> <tg-spoiler>"+a.name+"</tg-spoiler>"}
function today(){return new Date().toISOString().slice(0,10)}
function key(T,id){return T.slice(0,10)+"_"+id}
function user(T,id,name){let k=key(T,id);if(!DB.users[k])DB.users[k]={id,name,day:today(),used:0,bonus:0,paidUntil:0};let u=DB.users[k];if(u.day!==today()){u.day=today();u.used=0}return u}
function isPaid(u){return u.paidUntil>Date.now()}
function left(u){return isPaid(u)?"Unlimited ♾️":Math.max(0,5+u.bonus-u.used)}
function mainTxt(name,u,T){return "<b>⬇️ "+BOT_NAME+"</b> ✅\n\nHi "+name+" 👋\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n\n📥 <b>𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: "+left(u)+"</b>\n👥 <b>𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: "+(DB.refs[key(T,u.id)]||[]).length+" / 3</b>\n💎 <b>𝖯𝗅𝖺𝗇: "+(isPaid(u)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>"+(isClone(T)?"\n\n"+CREDIT:"")}
function planTxt(u,T){return "<b>👤 𝖬𝖸 𝖯𝖫𝖠𝖭</b>\n\n<blockquote>Free: 5 per day\nRefer 3 = +10 free</blockquote>\n\n📥 𝖫𝖾𝖿𝗍: <b>"+left(u)+"</b>\n👥 𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[key(T,u.id)]||[]).length+"</b>\n💎 𝖯𝗅𝖺𝗇: <b>"+(isPaid(u)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>"}
function dlTxt(u){return "<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(u)+"</b>\n\n⚠️ <b>Save video after download, it deletes after 2 minutes</b>"}
async function notJoined(T,id,S){if(String(id)===ADMIN_ID||String(id)===S.owner)return[];let a=[];for(const ch of S.channels){let r=await call(T,"getChatMember",{chat_id:ch,user_id:id});if(!["member","administrator","creator"].includes(r.result?.status))a.push(ch)}return a}
function kbJoin(S,miss){let rows=S.channels.map((ch,i)=>[{text:(miss.includes(ch)?"🔒 ":"✅ ")+"channel"+(i+1),url:"https://t.me/"+ch.replace("@","")}]);rows.push([{text:"✅ 𝖨 𝖩𝖮𝖨𝖭𝖤𝖣 𝖠𝖫𝖫",callback_data:"check_join"}]);return{inline_keyboard:rows}}
function chList(S){return S.channels.length?S.channels.map((c,i)=>"<b>channel"+(i+1)+"</b> "+c).join("\n"):"<i>No channel added yet</i>"}
async function cleanDeletes(){let now=Date.now(),keep=[];for(const d of DB.deleteQueue){if(d.at<=now)await call(d.token,"deleteMessage",{chat_id:d.chatId,message_id:d.msgId});else keep.push(d)}DB.deleteQueue=keep}
async function setCommands(T){await call(T,"setMyCommands",{commands:[{command:"start",description:"⬇️ Start bot"},{command:"download",description:"⬇️ Download TikTok video"},{command:"plan",description:"👤 My plan and limit"}]})}
async function animate(T,chatId,msgId){const f=["⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▱▱▱▱▱▱▱▱▱▱ 0%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▱▱▱▱▱▱▱▱ 20%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▱▱▱▱▱▱ 40%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▰▰▱▱▱▱ 60%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▰▰▰▰▱▱ 80%","✅ 𝖠𝖫𝖬𝖮𝖲𝖳 𝖱𝖤𝖠𝖣𝖸\n\n▰▰▰▰▰▰▰▰▰▰ 100%"];for(const x of f){await call(T,"editMessageText",{chat_id:chatId,message_id:msgId,text:"<b>"+x+"</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>",parse_mode:"HTML"});await sleep(450)}}
async function downloadTikTok(T,chatId,uid,url,send){
 let u=user(T,uid);
 if(!isPaid(u)&&left(u)<=0){await send(chatId,"<b>🔒 𝖥𝖱𝖤𝖤 𝖫𝖨𝖬𝖨𝖳 𝖥𝖨𝖭𝖨𝖲𝖧𝖤𝖣</b>\n\n<blockquote>Refer 3 people to earn more free downloads, or tap UPGRADE.</blockquote>",{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});return}
 let load=await send(chatId,"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦</b>\n\n▱▱▱▱▱▱▱▱▱▱ 0%"),loadId=load.result?.message_id;
 try{
  let anim=loadId?animate(T,chatId,loadId):Promise.resolve();
  let j=await(await fetch("https://www.tikwm.com/api/?url="+encodeURIComponent(url))).json();await anim;
  let v=j.data?.play;if(!v)throw"no";if(!v.startsWith("http"))v="https://www.tikwm.com"+v;
  u.used++;
  let caption="<b>✅ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖣</b>\n\n<blockquote>"+(j.data.title||"TikTok video").slice(0,120)+"</blockquote>\n\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(u)+"</b>\n\n⚠️ <b>Save this video now, it will be deleted after 2 minutes</b>"+(isClone(T)?"\n\n"+CREDIT:"\n\n⬇️ Downloader from @anointedhubttdownloderbot");
  let sent=await call(T,"sendVideo",{chat_id:chatId,video:v,caption,parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]}});
  if(sent.ok&&sent.result)DB.deleteQueue.push({token:T,chatId,msgId:sent.result.message_id,at:Date.now()+120000});
  else{let s2=await send(chatId,"<b>✅ 𝖱𝖤𝖠𝖣𝖸</b>\n\n"+v+"\n\n⚠️ <b>Save now, deleted after 2 minutes</b>"+(isClone(T)?"\n\n"+CREDIT:""),{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]});if(s2.result)DB.deleteQueue.push({token:T,chatId,msgId:s2.result.message_id,at:Date.now()+120000})}
  if(loadId)await call(T,"deleteMessage",{chat_id:chatId,message_id:loadId});
 }catch(e){if(loadId)await call(T,"editMessageText",{chat_id:chatId,message_id:loadId,text:"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>Check link is TikTok and public, then try again.</blockquote>",parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝖳𝖱𝖸 𝖠𝖦𝖠𝖨𝖭",callback_data:"dl"}],[BACK]]}})}
}
export default async function handler(req,res){
try{
 const T=(req.query&&req.query.clone)||process.env.BOT_TOKEN||"";
 const S=settings(T,req.query&&req.query.owner);
 if(req.method==="GET"){await cleanDeletes();if(T)await setCommands(T);return res.status(200).json({ok:true,active:true,bot:BOT_USER,token:T?"FOUND":"MISSING",clone:isClone(T),time:new Date().toISOString()})}
 if(req.method!=="POST")return res.status(200).send("ok");
 await cleanDeletes();
 const u=req.body||{};
 const send=(c,t,k)=>call(T,"sendMessage",{chat_id:c,text:t,parse_mode:"HTML",reply_markup:k});
 const edit=(c,m,t,k)=>call(T,"editMessageText",{chat_id:c,message_id:m,text:t,parse_mode:"HTML",reply_markup:k});
 const ans=(id,t)=>call(T,"answerCallbackQuery",{callback_query_id:id,text:t||""});
 const isMainAdmin=id=>String(id)===ADMIN_ID;
 const isBotAdmin=id=>isMainAdmin(id)||String(id)===S.owner;
 if(u.message){
  const m=u.message,chatId=m.chat.id,uid=m.from.id,text=m.text||"",name=m.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(text==="/cancel"||text==="/menu"){DB.waitSupport[k]=DB.waitReceipt[k]=DB.waitCloneReceipt[k]=DB.waitToken[k]=false;await send(chatId,mainTxt(name,me,T),kb(T,S));return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text==="/admin"){await send(chatId,"<b>🔐 𝖠𝖣𝖬𝖨𝖭</b>\n\n👥 Users: "+Object.keys(DB.users).length+"\n📢 Channels:\n"+chList(S)+"\n\n🏦 Bank:\n"+accountTxt(S.account)+"\n\n<b>Commands:</b>\n<code>/setbank 0123456789|BankName|ACCOUNT NAME</code>\n<code>/addchannel @YourChannel</code>\n<code>/delchannel @YourChannel</code>\n<code>/approve USER_ID</code>"+(isClone(T)?"":"\n<code>/approveclone USER_ID</code>"),{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text.startsWith("/setbank")){let p=text.replace("/setbank","").trim().split("|").map(x=>x.trim());if(p.length!==3){await send(chatId,"<b>❌ 𝖶𝖱𝖮𝖭𝖦 𝖥𝖮𝖱𝖬𝖠𝖳</b>\n\n<code>/setbank 0123456789|BankName|ACCOUNT NAME</code>",kb(T,S));return res.status(200).send("ok")}S.account={number:p[0],bank:p[1],name:p[2]};await send(chatId,"<b>✅ 𝖡𝖠𝖭𝖪 𝖲𝖠𝖵𝖤𝖣</b>\n\n"+accountTxt(S.account),kb(T,S));return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text.startsWith("/addchannel")){let ch=text.split(" ")[1];if(ch?.startsWith("@")&&!S.channels.includes(ch))S.channels.push(ch);await send(chatId,"<b>✅ 𝖢𝖧𝖠𝖭𝖭𝖤𝖫 𝖠𝖣𝖣𝖤𝖣</b>\n\n"+chList(S)+"\n\n<blockquote>Make this bot admin in that channel.</blockquote>",kb(T,S));return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text.startsWith("/delchannel")){S.channels=S.channels.filter(c=>c!==text.split(" ")[1]);await send(chatId,"<b>✅ 𝖢𝖧𝖠𝖭𝖭𝖤𝖫 𝖱𝖤𝖬𝖮𝖵𝖤𝖣</b>\n\n"+chList(S),kb(T,S));return res.status(200).send("ok")}
  if(!isClone(T)&&isMainAdmin(uid)&&text.startsWith("/approveclone")){let id=text.split(" ")[1];DB.waitToken[key(T,id)]=true;await send(id,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 ✅</b>\n\n<blockquote>Now create your bot:\n1. Go to @BotFather\n2. Send /newbot\n3. Write bot name\n4. Write username ending with bot\n5. Copy the token BotFather gives you\n6. Paste token here now</blockquote>",{inline_keyboard:[[BACK]]});await send(chatId,"<b>✅ 𝖢𝖫𝖮𝖭𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",kb(T,S));return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text.startsWith("/approve")){let id=text.split(" ")[1];user(T,id).paidUntil=Date.now()+604800000;await send(id,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 ✅</b>\n\n<blockquote>1 week unlimited downloads unlocked.</blockquote>",kb(T,S));await send(chatId,"<b>✅ 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",kb(T,S));return res.status(200).send("ok")}
  if(isBotAdmin(uid)&&text.startsWith("/reply")){let p=text.split(" ");await send(p[1],"<b>💬 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n\n<blockquote>"+p.slice(2).join(" ")+"</blockquote>",kb(T,S));await send(chatId,"<b>✅ 𝖲𝖤𝖭𝖳</b>",kb(T,S));return res.status(200).send("ok")}
  if(!isClone(T)&&DB.waitToken[k]&&text.includes(":")){
   DB.waitToken[k]=false;let token=text.trim();
   await send(chatId,"<b>🤖 𝖡𝖴𝖨𝖫𝖣𝖨𝖭𝖦 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳...</b>");
   let meBot=await call(token,"getMe",{});
   if(!meBot.ok){DB.waitToken[k]=true;await send(chatId,"<b>❌ 𝖶𝖱𝖮𝖭𝖦 𝖳𝖮𝖪𝖤𝖭</b>\n\n<blockquote>Copy full token from @BotFather and paste again.</blockquote>",{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
   let set=await call(token,"setWebhook",{url:"https://ttdownloderbot.vercel.app/api/webhook?clone="+encodeURIComponent(token)+"&owner="+uid});
   await setCommands(token);settings(token,uid);
   if(set.ok){await send(chatId,"<b>✅ 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳 𝖨𝖲 𝖫𝖨𝖵𝖤</b>\n\n👉 @"+meBot.result.username+"\n\n<blockquote>Open your bot, press START, then /admin to add your bank and channel.</blockquote>",kb(T,S));await send(ADMIN_ID,"<b>🤖 𝖭𝖤𝖶 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳</b>\n@"+meBot.result.username+"\nOwner: "+name+" <code>"+uid+"</code>")}
   else await send(chatId,"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖡𝖴𝖨𝖫𝖣</b>",kb(T,S));
   return res.status(200).send("ok");
  }
  if(!isClone(T)&&DB.waitCloneReceipt[k]&&(m.photo||text)){DB.waitCloneReceipt[k]=false;await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approveclone "+uid+"</code>",parse_mode:"HTML"});else await send(ADMIN_ID,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approveclone "+uid+"</code>");return res.status(200).send("ok")}
  if(DB.waitReceipt[k]&&(m.photo||text)){DB.waitReceipt[k]=false;let owner=S.owner||ADMIN_ID;await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});if(m.photo)await call(T,"sendPhoto",{chat_id:owner,photo:m.photo[m.photo.length-1].file_id,caption:"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approve "+uid+"</code>",parse_mode:"HTML"});else await send(owner,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approve "+uid+"</code>");return res.status(200).send("ok")}
  if(DB.waitSupport[k]&&text&&!text.startsWith("/")){DB.waitSupport[k]=false;let owner=S.owner||ADMIN_ID;await send(chatId,"<b>✅ 𝖲𝖤𝖭𝖳 𝖳𝖮 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>",{inline_keyboard:[[BACK]]});await send(owner,"<b>🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n"+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/reply "+uid+" message</code>");return res.status(200).send("ok")}
  if(text==="/download"){let miss=await notJoined(T,uid,S);if(miss.length)await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n"+chList(S),kbJoin(S,miss));else await send(chatId,dlTxt(me),{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(text==="/plan"){await send(chatId,planTxt(me,T),{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});return res.status(200).send("ok")}
  if(text.startsWith("/start")){
   await setCommands(T);
   let param=text.split(" ")[1]||"";
   if(param.startsWith("ref_")){let inv=param.replace("ref_",""),invK=key(T,inv);if(String(inv)!==String(uid)&&!DB.referredBy[k]){DB.referredBy[k]=inv;DB.refs[invK]=DB.refs[invK]||[];if(!DB.refs[invK].includes(String(uid)))DB.refs[invK].push(String(uid));let c=DB.refs[invK].length;if(c%3===0){user(T,inv).bonus+=10;await send(inv,"<b>🎉 3 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫𝖲 𝖢𝖮𝖬𝖯𝖫𝖤𝖳𝖤!</b>\n\n<blockquote>+10 free downloads unlocked ✅</blockquote>",kb(T,S))}else await send(inv,"<b>🎉 𝖭𝖤𝖶 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫 "+c+"/3</b>",kb(T,S))}}
   let miss=await notJoined(T,uid,S);
   if(miss.length){await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖴𝖲𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(S)+(isClone(T)?"\n\n"+CREDIT:""),kbJoin(S,miss));return res.status(200).send("ok")}
   await send(chatId,mainTxt(name,me,T),kb(T,S));return res.status(200).send("ok");
  }
  if(text.includes("tiktok.com")){let miss=await notJoined(T,uid,S);if(miss.length){DB.pendingLink[k]=text.trim();await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n"+chList(S),kbJoin(S,miss))}else await downloadTikTok(T,chatId,uid,text.trim(),send);return res.status(200).send("ok")}
  if(text&&!text.startsWith("/")){await send(chatId,"<b>⬇️ 𝖯𝖠𝖲𝖳𝖤 𝖳𝖨𝖪𝖳𝖮𝖪 𝖫𝖨𝖭𝖪</b>\n\n<blockquote>Example: https://vm.tiktok.com/xxxx/</blockquote>",kb(T,S));return res.status(200).send("ok")}
 }
 if(u.callback_query){
  const q=u.callback_query,chatId=q.message.chat.id,uid=q.from.id,data=q.data,mid=q.message.message_id,name=q.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(data==="check_join"){let miss=await notJoined(T,uid,S);if(miss.length){await ans(q.id,"❌ Join all first");await edit(chatId,mid,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖴𝖲𝖤 𝖡𝖮𝖳</b>\n\n"+chList(S),kbJoin(S,miss))}else{await edit(chatId,mid,mainTxt(name,me,T),kb(T,S));await ans(q.id,"✅ Verified");if(DB.pendingLink[k]){let l=DB.pendingLink[k];delete DB.pendingLink[k];await downloadTikTok(T,chatId,uid,l,send)}}return res.status(200).send("ok")}
  if(data==="back"){await edit(chatId,mid,mainTxt(name,me,T),kb(T,S));await ans(q.id);return res.status(200).send("ok")}
  if(data==="dl"){await edit(chatId,mid,dlTxt(me),{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="plan"){await edit(chatId,mid,planTxt(me,T),{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="refer"){let b=await call(T,"getMe",{});await edit(chatId,mid,"<b>👥 𝖱𝖤𝖥𝖤𝖱 3 = +10 𝖥𝖱𝖤𝖤</b>\n\n<blockquote>Share your invite link. When 3 people start bot, you get +10 downloads.</blockquote>\n\n<code>https://t.me/"+(b.result?.username||BOT_USER)+"?start=ref_"+uid+"</code>\n\n👥 𝖸𝗈𝗎𝗋 𝗋𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[k]||[]).length+"</b>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="pay"){DB.waitReceipt[k]=true;await edit(chatId,mid,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤</b>\n\n<blockquote>₦3,000 for 1 week unlimited downloads.</blockquote>\n\n"+accountTxt(S.account)+"\n\n<blockquote>After payment, send receipt photo here now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="clone"&&!isClone(T)){DB.waitCloneReceipt[k]=true;await edit(chatId,mid,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>Get your own TikTok downloader bot like this one.\nPrice: ₦10,000 one time.\nYou can add your own bank and your own channel.</blockquote>\n\n"+accountTxt(MAIN_ACCOUNT)+"\n\n<blockquote>After payment, send receipt photo here.\nAfter approval, bot will guide you:\n1. Create bot in @BotFather\n2. Copy token\n3. Paste token here\n4. Your bot goes live instantly</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="support"){DB.waitSupport[k]=true;await edit(chatId,mid,"<b>🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n\n<blockquote>Type message now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  await ans(q.id);
 }
 return res.status(200).send("ok");
}catch(e){return res.status(200).send("ok")}
}
