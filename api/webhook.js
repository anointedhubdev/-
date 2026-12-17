let DB={users:{},refs:{},referredBy:{},channels:["@PremiumNestNG"],waitSupport:{},waitReceipt:{},pendingLink:{}};
const ADMIN_ID="6477524671";
const BOT_USER="anointedhubttdownloderbot";
const BOT_NAME="𝗔𝗡𝗢𝗜𝗡𝗧𝗘𝗗𝗛𝗨𝗕 𝗧𝗜𝗞𝗧𝗢𝗞 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗘𝗥 𝗕𝗢𝗧";
const BOT_DESC="⬇️ Paste TikTok link, get video without watermark. Free 5 per day.";
const BACK={text:"🔙 𝗕𝗔𝗖𝗞",callback_data:"back"};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(T,m,b){try{const r=await fetch("https://api.telegram.org/bot"+T+"/"+m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});return await r.json()}catch(e){return{}}}
function kb(){return{inline_keyboard:[
[{text:"⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗",callback_data:"dl"},{text:"👤 𝗠𝗬 𝗣𝗟𝗔𝗡",callback_data:"plan"}],
[{text:"👥 𝗥𝗘𝗙𝗘𝗥",callback_data:"refer"},{text:"💎 𝗣𝗔𝗬 ₦3,000",callback_data:"pay"}],
[{text:"🆘 𝗦𝗨𝗣𝗣𝗢𝗥𝗧",callback_data:"support"},{text:"❓ 𝗛𝗢𝗪",callback_data:"how"}]
]}}
function today(){return new Date().toISOString().slice(0,10)}
function user(id,name){if(!DB.users[id])DB.users[id]={id,name,day:today(),used:0,bonus:0,paidUntil:0,total:0};let u=DB.users[id];if(u.day!==today()){u.day=today();u.used=0}return u}
function isPaid(u){return u.paidUntil>Date.now()}
function left(u){return isPaid(u)?"Unlimited ♾️":Math.max(0,5+u.bonus-u.used)}
function mainTxt(name,u){return "<b>⬇️ "+BOT_NAME+"</b> ✅\n\nHi "+name+" 👋\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝗣𝗮𝘀𝘁𝗲 𝗧𝗶𝗸𝗧𝗼𝗸 𝗹𝗶𝗻𝗸 𝗻𝗼𝘄 👇</b>\n\n📥 <b>𝗟𝗲𝗳𝘁 𝘁𝗼𝗱𝗮𝘆: "+left(u)+"</b>\n👥 <b>𝗥𝗲𝗳𝗲𝗿𝗿𝗮𝗹𝘀: "+(DB.refs[u.id]||[]).length+" / 3</b>\n💎 <b>𝗣𝗹𝗮𝗻: "+(isPaid(u)?"𝗣𝗔𝗜𝗗 ✅":"𝗙𝗥𝗘𝗘")+"</b>"}
async function notJoined(T,id){if(String(id)===ADMIN_ID)return[];let a=[];for(const ch of DB.channels){let r=await call(T,"getChatMember",{chat_id:ch,user_id:id});let s=r.result?.status;if(!["member","administrator","creator"].includes(s))a.push(ch)}return a}
function kbJoin(miss){let rows=DB.channels.map((ch,i)=>[{text:(miss.includes(ch)?"🔒 ":"✅ ")+"channel"+(i+1),url:"https://t.me/"+ch.replace("@","")}]);rows.push([{text:"✅ 𝗜 𝗝𝗢𝗜𝗡𝗘𝗗 𝗔𝗟𝗟",callback_data:"check_join"}]);return{inline_keyboard:rows}}
function chList(){return DB.channels.map((c,i)=>"<b>channel"+(i+1)+"</b>").join("\n")}
async function animate(T,chatId,msgId){
  const frames=[
    "⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚\n\n▱▱▱▱▱▱▱▱▱▱ 0%",
    "⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚\n\n▰▰▱▱▱▱▱▱▱▱ 20%",
    "⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚\n\n▰▰▰▰▱▱▱▱▱▱ 40%",
    "⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚\n\n▰▰▰▰▰▰▱▱▱▱ 60%",
    "⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚\n\n▰▰▰▰▰▰▰▰▱▱ 80%",
    "✅ 𝗔𝗟𝗠𝗢𝗦𝗧 𝗥𝗘𝗔𝗗𝗬\n\n▰▰▰▰▰▰▰▰▰▰ 100%"
  ];
  for(const f of frames){
    await call(T,"editMessageText",{chat_id:chatId,message_id:msgId,text:"<b>"+f+"</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>",parse_mode:"HTML"});
    await sleep(450);
  }
}
async function downloadTikTok(T,chatId,uid,url,send){
  let u=user(uid);
  if(!isPaid(u)&&left(u)<=0){
    await send(chatId,"<b>🔒 𝗙𝗥𝗘𝗘 𝗟𝗜𝗠𝗜𝗧 𝗙𝗜𝗡𝗜𝗦𝗛𝗘𝗗</b>\n\n<blockquote>Free is 5 per day.\nRefer 3 people = +10 free downloads\nOR pay ₦3,000 for 1 week unlimited</blockquote>",{inline_keyboard:[[{text:"👥 𝗥𝗘𝗙𝗘𝗥",callback_data:"refer"}],[{text:"💎 𝗣𝗔𝗬 ₦3,000",callback_data:"pay"}],[BACK]]});
    return;
  }
  let load=await send(chatId,"<b>⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗜𝗡𝗚</b>\n\n▱▱▱▱▱▱▱▱▱▱ 0%");
  let loadId=load.result?.message_id;
  try{
    // start animation and fetch at same time
    let anim=loadId?animate(T,chatId,loadId):Promise.resolve();
    let r=await fetch("https://www.tikwm.com/api/?url="+encodeURIComponent(url));
    let j=await r.json();
    await anim;
    let v=j.data?.play;
    if(!v)throw"no";
    if(!v.startsWith("http"))v="https://www.tikwm.com"+v;
    u.used++;u.total++;
    let sent=await call(T,"sendVideo",{chat_id:chatId,video:v,caption:"<b>✅ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗘𝗗</b>\n\n<blockquote>"+(j.data.title||"TikTok video").slice(0,150)+"</blockquote>\n\n📥 𝗟𝗲𝗳𝘁 𝘁𝗼𝗱𝗮𝘆: <b>"+left(u)+"</b>",parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝗔𝗡𝗢𝗧𝗛𝗘𝗥",callback_data:"dl"}],[BACK]]}});
    if(!sent.ok){
      // fallback as document link if video too big
      await send(chatId,"<b>✅ 𝗥𝗘𝗔𝗗𝗬</b>\n\n<blockquote>Tap link to download video:</blockquote>\n"+v,{inline_keyboard:[[{text:"⬇️ 𝗔𝗡𝗢𝗧𝗛𝗘𝗥",callback_data:"dl"}],[BACK]]});
    }
    if(loadId)await call(T,"deleteMessage",{chat_id:chatId,message_id:loadId});
  }catch(e){
    if(loadId)await call(T,"editMessageText",{chat_id:chatId,message_id:loadId,text:"<b>❌ 𝗖𝗢𝗨𝗟𝗗 𝗡𝗢𝗧 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗</b>\n\n<blockquote>Check link is TikTok and public, then try again.</blockquote>",parse_mode:"HTML",reply_markup:{inline_keyboard:[[{text:"⬇️ 𝗧𝗥𝗬 𝗔𝗚𝗔𝗜𝗡",callback_data:"dl"}],[BACK]]}});
  }
}
export default async function handler(req,res){
try{
 const T=process.env.BOT_TOKEN||"";
 if(req.method==="GET")return res.status(200).json({ok:true,bot:BOT_USER,token:T?"FOUND":"MISSING"});
 if(req.method!=="POST")return res.status(200).send("ok");
 const u=req.body||{};
 const send=(c,t,k)=>call(T,"sendMessage",{chat_id:c,text:t,parse_mode:"HTML",reply_markup:k});
 const edit=(c,m,t,k)=>call(T,"editMessageText",{chat_id:c,message_id:m,text:t,parse_mode:"HTML",reply_markup:k});
 const ans=(id,t)=>call(T,"answerCallbackQuery",{callback_query_id:id,text:t||""});
 const isAdmin=id=>String(id)===ADMIN_ID;
 if(u.message){
  const m=u.message,chatId=m.chat.id,uid=m.from.id,text=m.text||"",name=m.from.first_name||"Guest";
  let me=user(uid,name);
  if(text==="/cancel"||text==="/menu"){DB.waitSupport[uid]=false;DB.waitReceipt[uid]=false;await send(chatId,mainTxt(name,me),kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text==="/admin"){await send(chatId,"<b>🔐 𝗔𝗗𝗠𝗜𝗡</b>\n\n👥 Users: "+Object.keys(DB.users).length+"\n📢 Channels:\n"+chList()+"\n\n<code>/addchannel @Name</code>\n<code>/delchannel @Name</code>\n<code>/approve USER_ID</code>",{inline_keyboard:[[BACK]]});return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/addchannel")){let ch=text.split(" ")[1];if(ch?.startsWith("@")&&!DB.channels.includes(ch))DB.channels.push(ch);await send(chatId,"<b>✅ 𝗔𝗗𝗗𝗘𝗗</b>\n\n"+chList(),kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/delchannel")){let ch=text.split(" ")[1];DB.channels=DB.channels.filter(c=>c!==ch);await send(chatId,"<b>✅ 𝗥𝗘𝗠𝗢𝗩𝗘𝗗</b>\n\n"+chList(),kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/approve")){let id=text.split(" ")[1];let x=user(id);x.paidUntil=Date.now()+7*24*60*60*1000;await send(id,"<b>💎 𝗣𝗔𝗬𝗠𝗘𝗡𝗧 𝗔𝗣𝗣𝗥𝗢𝗩𝗘𝗗 ✅</b>\n\n<blockquote>1 week unlimited downloads unlocked.</blockquote>",kb());await send(chatId,"<b>✅ 𝗔𝗣𝗣𝗥𝗢𝗩𝗘𝗗 "+id+"</b>",kb());return res.status(200).send("ok")}
  if(isAdmin(uid)&&text.startsWith("/reply")){let p=text.split(" ");await send(p[1],"<b>💬 𝗦𝗨𝗣𝗣𝗢𝗥𝗧</b>\n\n<blockquote>"+p.slice(2).join(" ")+"</blockquote>",kb());await send(chatId,"<b>✅ 𝗦𝗘𝗡𝗧</b>",kb());return res.status(200).send("ok")}
  if(DB.waitReceipt[uid]&&(m.photo||text)){
    DB.waitReceipt[uid]=false;
    await send(chatId,"<b>✅ 𝗥𝗘𝗖𝗘𝗜𝗣𝗧 𝗥𝗘𝗖𝗘𝗜𝗩𝗘𝗗</b>\n\n<blockquote>Wait for approval.</blockquote>",{inline_keyboard:[[BACK]]});
    if(m.photo)await call(T,"sendPhoto",{chat_id:ADMIN_ID,photo:m.photo[m.photo.length-1].file_id,caption:"<b>💎 𝗣𝗔𝗬𝗠𝗘𝗡𝗧 ₦3,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<code>/approve "+uid+"</code>",parse_mode:"HTML"});
    else await send(ADMIN_ID,"<b>💎 𝗣𝗔𝗬𝗠𝗘𝗡𝗧 ₦3,000</b>\nFrom: "+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/approve "+uid+"</code>");
    return res.status(200).send("ok");
  }
  if(DB.waitSupport[uid]&&text&&!text.startsWith("/")){DB.waitSupport[uid]=false;await send(chatId,"<b>✅ 𝗦𝗘𝗡𝗧 𝗧𝗢 𝗦𝗨𝗣𝗣𝗢𝗥𝗧</b>",{inline_keyboard:[[BACK]]});await send(ADMIN_ID,"<b>🆘 𝗦𝗨𝗣𝗣𝗢𝗥𝗧</b>\n"+name+" <code>"+uid+"</code>\n\n<blockquote>"+text+"</blockquote>\n\n<code>/reply "+uid+" message</code>");return res.status(200).send("ok")}
  if(text.startsWith("/start")){
    let param=text.split(" ")[1]||"";
    if(param.startsWith("ref_")){
      let inv=param.replace("ref_","");
      if(String(inv)!==String(uid)&&!DB.referredBy[uid]){
        DB.referredBy[uid]=inv;DB.refs[inv]=DB.refs[inv]||[];
        if(!DB.refs[inv].includes(String(uid)))DB.refs[inv].push(String(uid));
        let count=DB.refs[inv].length;
        if(count%3===0){let x=user(inv);x.bonus+=10;await send(inv,"<b>🎉 3 𝗥𝗘𝗙𝗘𝗥𝗥𝗔𝗟𝗦 𝗖𝗢𝗠𝗣𝗟𝗘𝗧𝗘!</b>\n\n<blockquote>+10 free downloads unlocked ✅</blockquote>",kb())}
        else await send(inv,"<b>🎉 𝗡𝗘𝗪 𝗥𝗘𝗙𝗘𝗥𝗥𝗔𝗟 "+count+"/3</b>",kb());
      }
    }
    let miss=await notJoined(T,uid);
    if(miss.length){await send(chatId,"<b>🔒 𝗝𝗢𝗜𝗡 𝗧𝗛𝗘 𝗖𝗛𝗔𝗡𝗡𝗘𝗟𝗦 𝗧𝗢 𝗨𝗦𝗘 𝗕𝗢𝗧</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(),kbJoin(miss));return res.status(200).send("ok")}
    await send(chatId,mainTxt(name,me),kb());return res.status(200).send("ok");
  }
  if(text.includes("tiktok.com")){
    let miss=await notJoined(T,uid);
    if(miss.length){DB.pendingLink[uid]=text.trim();await send(chatId,"<b>🔒 𝗝𝗢𝗜𝗡 𝗧𝗛𝗘 𝗖𝗛𝗔𝗡𝗡𝗘𝗟𝗦 𝗧𝗢 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(),kbJoin(miss));return res.status(200).send("ok")}
    await downloadTikTok(T,chatId,uid,text.trim(),send);return res.status(200).send("ok");
  }
  if(text&&!text.startsWith("/")){await send(chatId,"<b>⬇️ 𝗣𝗔𝗦𝗧𝗘 𝗧𝗜𝗞𝗧𝗢𝗞 𝗟𝗜𝗡𝗞</b>\n\n<blockquote>Example: https://vm.tiktok.com/xxxx/</blockquote>",kb());return res.status(200).send("ok")}
 }
 if(u.callback_query){
  const q=u.callback_query,chatId=q.message.chat.id,uid=q.from.id,data=q.data,mid=q.message.message_id,name=q.from.first_name||"Guest";
  let me=user(uid,name);
  if(data==="check_join"){let miss=await notJoined(T,uid);if(miss.length){await ans(q.id,"❌ Join all first");await edit(chatId,mid,"<b>🔒 𝗝𝗢𝗜𝗡 𝗧𝗛𝗘 𝗖𝗛𝗔𝗡𝗡𝗘𝗟𝗦 𝗧𝗢 𝗨𝗦𝗘 𝗕𝗢𝗧</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n"+chList(),kbJoin(miss));return res.status(200).send("ok")}await edit(chatId,mid,mainTxt(name,me),kb());await ans(q.id,"✅ Verified");if(DB.pendingLink[uid]){let link=DB.pendingLink[uid];delete DB.pendingLink[uid];await downloadTikTok(T,chatId,uid,link,send)}return res.status(200).send("ok")}
  if(data==="back"){await edit(chatId,mid,mainTxt(name,me),kb());await ans(q.id);return res.status(200).send("ok")}
  if(data==="dl"){await edit(chatId,mid,"<b>⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n<b>𝗣𝗮𝘀𝘁𝗲 𝗧𝗶𝗸𝗧𝗼𝗸 𝗹𝗶𝗻𝗸 𝗻𝗼𝘄 👇</b>\n📥 𝗟𝗲𝗳𝘁 𝘁𝗼𝗱𝗮𝘆: <b>"+left(me)+"</b>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="plan"){await edit(chatId,mid,"<b>👤 𝗠𝗬 𝗣𝗟𝗔𝗡</b>\n\n<blockquote>Free: 5 per day\nRefer 3 = +10 free\nPaid: ₦3,000 / 1 week unlimited</blockquote>\n\n📥 𝗟𝗲𝗳𝘁: <b>"+left(me)+"</b>\n👥 𝗥𝗲𝗳𝗲𝗿𝗿𝗮𝗹𝘀: <b>"+(DB.refs[uid]||[]).length+"</b>\n💎 𝗣𝗹𝗮𝗻: <b>"+(isPaid(me)?"𝗣𝗔𝗜𝗗 ✅":"𝗙𝗥𝗘𝗘")+"</b>",{inline_keyboard:[[{text:"👥 𝗥𝗘𝗙𝗘𝗥",callback_data:"refer"}],[{text:"💎 𝗣𝗔𝗬 ₦3,000",callback_data:"pay"}],[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="refer"){await edit(chatId,mid,"<b>👥 𝗥𝗘𝗙𝗘𝗥 3 = +10 𝗙𝗥𝗘𝗘</b>\n\n<blockquote>Share your invite link. When 3 people start bot, you get +10 downloads.</blockquote>\n\n<code>https://t.me/"+BOT_USER+"?start=ref_"+uid+"</code>\n\n👥 𝗬𝗼𝘂𝗿 𝗿𝗲𝗳𝗲𝗿𝗿𝗮𝗹𝘀: <b>"+(DB.refs[uid]||[]).length+"</b>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="pay"){DB.waitReceipt[uid]=true;await edit(chatId,mid,"<b>💎 𝗣𝗔𝗬 ₦3,000 / 1 𝗪𝗘𝗘𝗞</b>\n\n<blockquote>Unlimited TikTok downloads for 7 days.</blockquote>\n\n🏦 <b>OPay</b>\n<code>6495685019</code>\n<b>ANOINTED ACHILEFU IFECHIDERE</b>\n\n<blockquote>After payment, send receipt photo here now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="support"){DB.waitSupport[uid]=true;await edit(chatId,mid,"<b>🆘 𝗦𝗨𝗣𝗣𝗢𝗥𝗧</b>\n\n<blockquote>Type message now.</blockquote>",{inline_keyboard:[[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  if(data==="how"){await edit(chatId,mid,"<b>❓ 𝗛𝗢𝗪</b>\n\n<blockquote>"+BOT_DESC+"</blockquote>\n\n1. Join channel1\n2. Paste TikTok link\n3. Watch downloading animation\n4. Get video without watermark",{inline_keyboard:[[{text:"⬇️ 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗",callback_data:"dl"}],[BACK]]});await ans(q.id);return res.status(200).send("ok")}
  await ans(q.id);
 }
 return res.status(200).send("ok");
}catch(e){return res.status(200).send("ok")}
  }
