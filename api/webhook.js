let DB={users:{},refs:{},referredBy:{},channels:["@PremiumNestNG"],waitSupport:{},waitReceipt:{},waitCloneReceipt:{},waitToken:{},cloneApproved:{},pendingLink:{},deleteQueue:[]};
const ADMIN_ID="6477524671";
const BOT_USER="anointedhubttdownloderbot";
const BOT_NAME="𝖠𝖭𝖮𝖨𝖭𝖳𝖤𝖣𝖧𝖴𝖡 𝖳𝖨𝖪𝖳𝖮𝖪 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖱 𝖡𝖮𝖳";
const BOT_DESC="⬇️ Paste TikTok link, get video without watermark. Free 5 per day, refer 3 to earn more.";
const CREDIT="🤖 Bot made from @anointedhubttdownloderbot";
const BACK={text:"🔙 𝖡𝖠𝖢𝖪",callback_data:"back"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(T,m,b){try{const r=await fetch("https://api.telegram.org/bot"+T+"/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return await r.json()}catch(e){return{}}}
function kb(){return{inline_keyboard:[
[{text:"⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣",callback_data:"dl"},{text:"👤 𝖬𝖸 𝖯𝖫𝖠𝖭",callback_data:"plan"}],
[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"},{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],
[{text:"🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳",callback_data:"clone"},{text:"🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳",callback_data:"support"}]
]}}
function accountTxt(){return "Tap to reveal 👇\n<b>Account Number:</b> <tg-spoiler>6495685019</tg-spoiler>\n<b>Bank:</b> <tg-spoiler>【entity-OPay¦canonical_name=OPay】</tg-spoiler>\n<b>Account Name:</b> <tg-spoiler>ANOINTED IFECHIDERE ACHILEFU</tg-spoiler>"}
function today(){return new Date().toISOString().slice(0,10)}
function key(T,id){return T.slice(0,10)+"_"+id}
function user(T,id,name){let k=key(T,id);if(!DB.users[k])DB.users[k]={id,name,day:today(),used:0,bonus:0,paidUntil:0,total:0};let u=DB.users[k];if(u.day!==today()){u.day=today();u.used=0}return u}
function isPaid(u){return u.paidUntil>Date.now()}
function left(u){return isPaid(u)?"Unlimited ♾️":Math.max(0,5+u.bonus-u.used)}
function mainTxt(name,u,T){return "<b>⬇️ "+BOT_NAME+"</b> ✅\n\nHi "+name+" 👋\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n\n📥 <b>𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: "+left(u)+"</b>\n👥 <b>𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: "+(DB.refs[key(T,u.id)]||[]).length+" / 3</b>\n💎 <b>𝖯𝗅𝖺𝗇: "+(isPaid(u)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>\n\n<blockquote>"+CREDIT+"</blockquote>"}
async function notJoined(T,id){if(String(id)===ADMIN_ID)return[];let a=[];for(const ch of DB.channels){let r=await call(T,"getChatMember",{chat_id:ch,user_id:id});let s=r.result?.status;if(!["member","administrator","creator"].includes(s))a.push(ch)}return a}
function kbJoin(miss){let rows=DB.channels.map((ch,i)=>[{text:(miss.includes(ch)?"🔒 ":"✅ ")+"channel"+(i+1),url:"https://t.me/"+ch.replace("@","")}]);rows.push([{text:"✅ 𝖨 𝖩𝖮𝖨𝖭𝖤𝖣 𝖠𝖫𝖫",callback_data:"check_join"}]);return{inline_keyboard:rows}}
function chList(){return DB.channels.map((c,i)=>"<b>channel"+(i+1)+"</b>").join("\n")}
async function cleanDeletes(){
  let now=Date.now(),keep=[];
  for(const d of DB.deleteQueue){
    if(d.at<=now){await call(d.token,"deleteMessage",{chat_id:d.chatId,message_id:d.msgId})}
    else keep.push(d);
  }
  DB.deleteQueue=keep;
}
async function animate(T,chatId,msgId){
  const frames=["⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▱▱▱▱▱▱▱▱▱▱ 0%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▱▱▱▱▱▱▱▱ 20%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▱▱▱▱▱▱ 40%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▰▰▱▱▱▱ 60%","⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦\n\n▰▰▰▰▰▰▰▰▱▱ 80%","✅ 𝖠𝖫𝖬𝖮𝖲𝖳 𝖱𝖤𝖠𝖣𝖸\n\n▰▰▰▰▰▰▰▰▰▰ 100%"];
  for(const f of frames){await call(T,"editMessageText",{chat_id:chatId,message_id:msgId,text:"<b>"+f+"</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>",parse_mode:"HTML"});await sleep(450)}
}
async function downloadTikTok(T,chatId,uid,url,send){
  let u=user(T,uid);
  if(!isPaid(u)&&left(u)<=0){
    await send(chatId,"<b>🔒 𝖥𝖱𝖤𝖤 𝖫𝖨𝖬𝖨𝖳 𝖥𝖨𝖭𝖨𝖲𝖧𝖤𝖣</b>\n\n<blockquote>Refer 3 people to earn more free downloads, or tap UPGRADE.</blockquote>",{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});
    return;
  }
  let load=await send(chatId,"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖨𝖭𝖦</b>\n\n▱▱▱▱▱▱▱▱▱▱ 0%");
  let loadId=load.result?.message_id;
  try{
    let anim=loadId?animate(T,chatId,loadId):Promise.resolve();
    let r=await fetch("https://www.tikwm.com/api/?url="+encodeURIComponent(url));
    let j=await r.json();await anim;
    let v=j.data?.play;if(!v)throw"no";
    if(!v.startsWith("http"))v="https://www.tikwm.com"+v;
    u.used++;u.total++;
    let caption="<b>✅ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣𝖤𝖣</b>\n\n<blockquote>"+(j.data.title||"TikTok video").slice(0,120)+"</blockquote>\n\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(u)+"</b>\n⬇️ Downloader from @anointedhubttdownloderbot\n\n⚠️ <b>Save this video now, it will be deleted after 2 minutes</b>";
    let sent=await call(T,"sendVideo",{chat_id:chatId,video:v,caption,parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]}});
    if(sent.ok&&sent.result){
      DB.deleteQueue.push({token:T,chatId,msgId:sent.result.message_id,at:Date.now()+2*60*1000});
    }else{
      let s2=await send(chatId,"<b>✅ 𝖱𝖤𝖠𝖣𝖸</b>\n\n"+v+"\n\n⬇️ Downloader from @anointedhubttdownloderbot\n\n⚠️ <b>Save now, deleted after 2 minutes</b>",{inline_keyboard:[[{text:"⬇️ 𝖠𝖭𝖮𝖳𝖧𝖤𝖱",callback_data:"dl"}],[BACK]]});
      if(s2.result)DB.deleteQueue.push({token:T,chatId,msgId:s2.result.message_id,at:Date.now()+2*60*1000});
    }
    if(loadId)await call(T,"deleteMessage",{chat_id:chatId,message_id:loadId});
  }catch(e){
    if(loadId)await call(T,"editMessageText",{chat_id:chatId,message_id:loadId,text:"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>Check link is TikTok and public, then try again.</blockquote>",parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝖳𝖱𝖸 𝖠𝖦𝖠𝖨𝖭",callback_data:"dl"}],[BACK]]}});
  }
}
export default async function handler(req,res){
try{
 const cloneToken=(req.query&&req.query.clone)||"";
 const T=cloneToken||process.env.BOT_TOKEN||"";
 if(req.method==="GET")return res.status(200).json({ok:true,bot:BOT_USER,token:T?"FOUND":"MISSING"});
 if(req.method!=="POST")return res.status(200).send("ok");
 await cleanDeletes();
 const u=req.body||{};
 const send=(c,t,k)=>call(T,"sendMessage",{chat_id:c,text:t,parse_mode:"HTML",reply_markup:k});
 const edit=(c,m,t,k)=>call(T,"editMessageText",{chat_id:c,message_id:m,text:t,parse_mode:"HTML",reply_markup:k});
 const ans=(id,t)=>call(T,"answerCallbackQuery",{callback_query_id:id,text:t||""});
 const isAdmin=id=>String(id)===ADMIN_ID;
 if(u.message){
  const m=u.message,chatId=m.chat.id,uid=m.from.id,text=m.text||"",name=m.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(text==="/cancel"||text==="/menu"){DB.waitSupport[k]=false;DB.waitReceipt[k]=false;DB.waitCloneReceipt[k]=false;DB.waitToken[k]=false;await send(chatId,mainTxt(name,me,T),kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text==="/admin"){await send(chatId,"<b>🔐 𝖠𝖣𝖬𝖨𝖭</b>\n\n👥 Users: "+Object.keys(DB.users).length+"\n📢 Channels:\n"+chList()+"\n\n<code>/addchannel @Name</code>\n<code>/approve USER_ID</code>\n<code>/approveclone USER_ID</code>",{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/addchannel")){let ch=text.split(" ")[1];if(ch?.startsWith("@")&&!DB.channels.includes(ch))DB.channels.push(ch);await send(chatId,"<b>✅ 𝖠𝖣𝖣𝖤𝖣</b>\n\n"+chList(),kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/approveclone")){let id=text.split(" ")[1];DB.cloneApproved[id]=true;DB.waitToken[key(T,id)]=true;await send(id,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 ✅</b>\n\n<blockquote>Now create your bot:\n1. Go to @BotFather\n2. Send /newbot\n3. Write bot name\n4. Write username ending with bot\n5. Copy the token BotFather gives you\n6. Paste token here now</blockquote>",{inline_keyboard:[[BACK]]});await send(chatId,"<b>✅ 𝖢𝖫𝖮𝖭𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/approve")){let id=text.split(" ")[1];let x=user(T,id);x.paidUntil=Date.now()+7*24*60*60*1000;await send(id,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 ✅</b>\n\n<blockquote>1 week unlimited downloads unlocked.</blockquote>",kb());await send(chatId,"<b>✅ 𝖠𝖯𝖯𝖱𝖮𝖵𝖤𝖣 "+id+"</b>",kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/reply")){let p=text.split(" ");await send(p[1],"<b>💬 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n\n<blockquote>"+p.slice(2).join(" ")+"</blockquote>",kb());await send(chatId,"<b>✅ 𝖲𝖤𝖭𝖳</b>",kb());return res.status(200).send("ok")}

  // CLONE TOKEN - user pastes token, we build their bot
  if(DB.waitToken[k]&&text&&text.includes(":")){
    DB.waitToken[k]=false;
    let token=text.trim();
    await send(chatId,"<b>🤖 𝖡𝖴𝖨𝖫𝖣𝖨𝖭𝖦 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳...</b>\n\n<blockquote>Checking token, please wait.</blockquote>");
    let meBot=await call(token,"getMe",{});
    if(!meBot.ok){await send(chatId,"<b>❌ 𝖶𝖱𝖮𝖭𝖦 𝖳𝖮𝖪𝖤𝖭</b>\n\n<blockquote>Copy full token from @BotFather and paste again.</blockquote>",{inline_keyboard:[[{text:"🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳",callback_data:"clone"}],[BACK]]});DB.waitToken[k]=true;return res.status(200).send("ok")}
    let hook="https://ttdownloderbot.vercel.app/api/webhook?clone="+encodeURIComponent(token);
    let set=await call(token,"setWebhook",{url:hook});
    await call(token,"setMyCommands",{commands:[{command:"start",description:"⬇️ Start bot"},{command:"download",description:"⬇️ Download TikTok video"},{command:"plan",description:"👤 My plan and limit"}]});
    if(set.ok){
      await send(chatId,"<b>✅ 𝖸𝖮𝖴𝖱 𝖡𝖮𝖳 𝖨𝖲 𝖫𝖨𝖵𝖤</b>\n\n👉 @"+meBot.result.username+"\n\n<blockquote>Open your bot and press START.\nMake your bot admin in your channel for join check.</blockquote>\n\n<blockquote>"+CREDIT+"</blockquote>",kb());
      await send(ADMIN_ID,"<b>🤖 𝖭𝖤𝖶 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳</b>\n@"+meBot.result.username+"\nOwner: "+name+" <code>"+uid+"</code>");
    }else{
      await send(chatId,"<b>❌ 𝖢𝖮𝖴𝖫𝖣 𝖭𝖮𝖳 𝖡𝖴𝖨𝖫𝖣</b>\n\n<blockquote>Try paste token again.</blockquote>",kb());
    }
    return res.status(200).send("ok");
  }
  if(DB.waitCloneReceipt[k]&&(m.photo||text)){
    DB.waitCloneReceipt[k]=false;
    await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval. After approval, bot will guide you to create your bot and send token.</blockquote>",{inline_keyboard:[[BACK]]});
    if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approveclone "+uid+"</code>",parse_mode:"HTML"});
    else await send(ADMIN_ID,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approveclone "+uid+"</code>");
    return res.status(200).send("ok");
  }
  if(DB.waitReceipt[k]&&(m.photo||text)){
    DB.waitReceipt[k]=false;
    await send(chatId,"<b>✅ 𝖱𝖤𝖢𝖤𝖨𝖯𝖳 𝖱𝖤𝖢𝖤𝖨𝖵𝖤𝖣</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});
    if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approve "+uid+"</code>",parse_mode:"HTML"});
    else await send(ADMIN_ID,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤 𝖯𝖠𝖸𝖬𝖤𝖭𝖳</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approve "+uid+"</code>");
    return res.status(200).send("ok");
  }
  if(DB.waitSupport[k]&&text&&!text.startsWith("/")){DB.waitSupport[k]=false;await send(chatId,"<b>✅ 𝖲𝖤𝖭𝖳 𝖳𝖮 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>",{inline_keyboard:[[BACK]]});await send(ADMIN_ID,"<b>🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n"+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/reply "+uid+" message</code>");return res.status(200).send("ok")}

  if(text.startsWith("/start")||text==="/download"||text==="/plan"){
    if(text==="/plan"){await send(chatId,"<b>👤 𝖬𝖸 𝖯𝖫𝖠𝖭</b>\n\n📥 𝖫𝖾𝖿𝗍: <b>"+left(me)+"</b>\n👥 𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[k]||[]).length+"</b>\n💎 𝖯𝗅𝖺𝗇: <b>"+(isPaid(me)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>",kb());return res.status(200).send("ok")}
    let param=text.split(" ")[1]||"";
    if(param.startsWith("ref_")){
      let inv=param.replace("ref_",""),invK=key(T,inv);
      if(String(inv)!==String(uid)&&!DB.referredBy[k]){
        DB.referredBy[k]=inv;DB.refs[invK]=DB.refs[invK]||[];
        if(!DB.refs[invK].includes(String(uid)))DB.refs[invK].push(String(uid));
        let count=DB.refs[invK].length;
        if(count%3===0){let x=user(T,inv);x.bonus+=10;await send(inv,"<b>🎉 3 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫𝖲 𝖢𝖮𝖬𝖯𝖫𝖤𝖳𝖤!</b>\n\n<blockquote>+10 free downloads unlocked ✅</blockquote>",kb())}
        else await send(inv,"<b>🎉 𝖭𝖤𝖶 𝖱𝖤𝖥𝖤𝖱𝖱𝖠𝖫 "+count+"/3</b>",kb());
      }
    }
    let miss=await notJoined(T,uid);
    if(miss.length){await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖴𝖲𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList()+"\n\n<blockquote>"+CREDIT+"</blockquote>",kbJoin(miss));return res.status(200).send("ok")}
    await send(chatId,mainTxt(name,me,T),kb());return res.status(200).send("ok");
  }
  if(text.includes("tiktok.com")){
    let miss=await notJoined(T,uid);
    if(miss.length){DB.pendingLink[k]=text.trim();await send(chatId,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(),kbJoin(miss));return res.status(200).send("ok")}
    await downloadTikTok(T,chatId,uid,text.trim(),send);return res.status(200).send("ok");
  }
  if(text&&!text.startsWith("/")){await send(chatId,"<b>⬇️ 𝖯𝖠𝖲𝖳𝖤 𝖳𝖨𝖪𝖳𝖮𝖪 𝖫𝖨𝖭𝖪</b>\n\n<blockquote>Example: https://vm.tiktok.com/xxxx/</blockquote>",kb());return res.status(200).send("ok")}
 }
 if(u.callback_query){
  const q=u.callback_query,chatId=q.message.chat.id,uid=q.from.id,data=q.data,mid=q.message.message_id,name=q.from.first_name||"Guest";
  let me=user(T,uid,name),k=key(T,uid);
  if(data==="check_join"){let miss=await notJoined(T,uid);if(miss.length){await ans(q.id,"❌ Join all first");await edit(chatId,mid,"<b>🔒 𝖩𝖮𝖨𝖭 𝖳𝖧𝖤 𝖢𝖧𝖠𝖭𝖭𝖤𝖫𝖲 𝖳𝖮 𝖴𝖲𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(),kbJoin(miss));return res.status(200).send("ok")}await edit(chatId,mid,mainTxt(name,me,T),kb());await ans(q.id,"✅ Verified");if(DB.pendingLink[k]){let link=DB.pendingLink[k];delete DB.pendingLink[k];await downloadTikTok(T,chatId,uid,link,send)}return res.status(200).send("ok")}
  if(data==="back"){await edit(chatId,mid,mainTxt(name,me,T),kb());await ans(q.id);return res.status(200).send("ok")}
  if(data==="dl"){await edit(chatId,mid,"<b>⬇️ 𝖣𝖮𝖶𝖭𝖫𝖮𝖠𝖣</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝖯𝖺𝗌𝗍𝖾 𝖳𝗂𝗄𝖳𝗈𝗄 𝗅𝗂𝗇𝗄 𝗇𝗈𝗐 👇</b>\n📥 𝖫𝖾𝖿𝗍 𝗍𝗈𝖽𝖺𝗒: <b>"+left(me)+"</b>\n\n⚠️ <b>Save video after download, it deletes after 2 minutes</b>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="plan"){await edit(chatId,mid,"<b>👤 𝖬𝖸 𝖯𝖫𝖠𝖭</b>\n\n<blockquote>Free: 5 per day\nRefer 3 = +10 free</blockquote>\n\n📥 𝖫𝖾𝖿𝗍: <b>"+left(me)+"</b>\n👥 𝖱𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[k]||[]).length+"</b>\n💎 𝖯𝗅𝖺𝗇: <b>"+(isPaid(me)?"𝖯𝖠𝖨𝖣 ✅":"𝖥𝖱𝖤𝖤")+"</b>",{inline_keyboard:[[{text:"👥 𝖱𝖤𝖥𝖤𝖱",callback_data:"refer"}],[{text:"💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤",callback_data:"pay"}],[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="refer"){let meBot=await call(T,"getMe",{});let uname=meBot.result?.username||BOT_USER;await edit(chatId,mid,"<b>👥 𝖱𝖤𝖥𝖤𝖱 3 = +10 𝖥𝖱𝖤𝖤</b>\n\n<blockquote>Share your invite link. When 3 people start bot, you get +10 downloads.</blockquote>\n\n<code>https://t.me/"+uname+"?start=ref_"+uid+"</code>\n\n👥 𝖸𝗈𝗎𝗋 𝗋𝖾𝖿𝖾𝗋𝗋𝖺𝗅𝗌: <b>"+(DB.refs[k]||[]).length+"</b>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="pay"){DB.waitReceipt[k]=true;await edit(chatId,mid,"<b>💎 𝖴𝖯𝖦𝖱𝖠𝖣𝖤</b>\n\n<blockquote>₦3,000 for 1 week unlimited downloads.</blockquote>\n\n"+accountTxt()+"\n\n<blockquote>After payment, send receipt photo here now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="clone"){DB.waitCloneReceipt[k]=true;await edit(chatId,mid,"<b>🤖 𝖢𝖫𝖮𝖭𝖤 𝖡𝖮𝖳</b>\n\n<blockquote>Get your own TikTok downloader bot like this one.\nPrice: ₦10,000 one time.</blockquote>\n\n"+accountTxt()+"\n\n<blockquote>After payment, send receipt photo here.\nAfter approval, bot will guide you:\n1. Create bot in @BotFather\n2. Copy token\n3. Paste token here\n4. Your bot goes live instantly</blockquote>\n\n<blockquote>"+CREDIT+"</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="support"){DB.waitSupport[k]=true;await edit(chatId,mid,"<b>🆘 𝖲𝖴𝖯𝖯𝖮𝖱𝖳</b>\n\n<blockquote>Type message now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  await ans(q.id);
 }
 return res.status(200).send("ok");
}catch(e){return res.status(200).send("ok")}
}
