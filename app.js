"use strict";
{
const $=i=>document.getElementById(i), main=$('main'), sheet=$('sheet'), HOSTED=!!window.KM;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// ---- language: _(arabic, english)
let lang='ar';try{lang=localStorage.getItem('km-lang')==='en'?'en':'ar'}catch{}
const en=()=>lang==='en', _=(a,e)=>en()?e:a, sep=()=>_('، ',', ');
const P={check:'M5 12.500l4.500 4.500L19 7.500',x:'M6 6l12 12M18 6L6 18',next:'M14.500 5l-7 7 7 7',prev:'M9.500 5l7 7-7 7',mail:'M3 7l9 6.500L21 7M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2',down:'M12 4v11M7 11l5 5 5-5M5 20h14',copy:'M9 9h11v11H9zM5 15H4V4h11v1',user:'M12 11.500a3.700 3.700 0 1 0 0-7.500 3.700 3.700 0 0 0 0 7.500M4.500 20.500c.5-4 3.500-6 7.500-6s7 2 7.500 6',list:'M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1',drop:'M12 3.500s6.500 6.500 6.500 11a6.500 6.500 0 0 1-13 0c0-4.500 6.500-11 6.500-11'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const pl=(n,a,b,c,d,e1,e2)=>en()?(n===1?'1 '+e1:n+' '+e2):n===1?a:n===2?b:n>=3&&n<=10?n+' '+c:n+' '+d;
const nT=n=>n===0?_('لا مهام','No tasks'):pl(n,'مهمة واحدة','مهمتان','مهام','مهمة','task','tasks');
const nX=n=>pl(n,'مرة','مرتين','مرات','مرة','time','times');
// ---- dates (local, ISO strings)
const L=()=>en()?'en-GB':'ar-IQ-u-nu-latn', p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const f=(s,o)=>new Intl.DateTimeFormat(L(),o).format(D(s)), stamp=n=>new Intl.DateTimeFormat(L(),{dateStyle:'medium',timeStyle:'short'}).format(n);
const dShort=s=>f(s,{day:'numeric',month:'long'}), dLong=s=>f(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'}), wdN=i=>f(add('2026-12-27',i),{weekday:'long'});
const wk=s=>add(s,-D(s).getDay()), mo=s=>s.slice(0,7)+'-01', moEnd=s=>{const d=D(s);return iso(new Date(d.getFullYear(),d.getMonth()+1,0))};
let today=iso(new Date());
// ---- vocab
const F={daily:{a:'يومي',e:'Daily',c:'var(--d)'},weekly:{a:'أسبوعي',e:'Weekly',c:'var(--w)'},monthly:{a:'شهري',e:'Monthly',c:'var(--m)'},once:{a:'مرة واحدة',e:'One-time',c:'var(--o)'}};
const fn=k=>_(F[k].a,F[k].e), fl=()=>Object.keys(F).map(k=>[k,fn(k)]);
const PRN={high:['عالية','High'],normal:['عادية','Normal'],low:['منخفضة','Low']}, pr=k=>_(...(PRN[k]||PRN.normal));
const CATS=[['المحتوى','Content'],['النشر','Publishing'],['التوثيق','Documentation'],['الاستفسارات','Enquiries'],['التدريب ونقل المعرفة','Training and knowledge transfer'],['المؤشرات والتقارير','Metrics and reports'],['أخرى','Other']];
const cat=c=>{const x=CATS.find(x=>x[0]===c);return x?_(...x):c||''};
const TPL=[['daily','متابعة استفسارات الموظفين في بوابة المعرفة',3,'Follow up on staff enquiries in the knowledge portal'],['daily','مراجعة المحتوى الجديد قبل نشره',0,'Review new content before publishing'],['daily','تحديث سجل طلبات المعرفة',2,'Update the knowledge request log'],['weekly','تدقيق المقالات القديمة وتحديثها',0,'Audit and update older articles'],['weekly','توثيق الدروس المستفادة من المشاريع',2,'Document lessons learned from projects'],['weekly','إعداد النشرة المعرفية ونشرها',1,'Prepare and publish the knowledge newsletter'],['weekly','متابعة نشاط مجتمعات الممارسة',4,'Follow up on communities of practice'],['monthly','إعداد تقرير مؤشرات إدارة المعرفة',5,'Prepare the knowledge management metrics report'],['monthly','تنظيم جلسة نقل معرفة',4,'Run a knowledge transfer session'],['monthly','مراجعة تصنيف المحتوى وصلاحيات الوصول',0,'Review content taxonomy and access rights'],['monthly','تحديث خريطة المعرفة ودليل الخبراء',2,'Update the knowledge map and expert directory']];
const SNM={skip:['معفاة','Excused'],late:['منجزة بعد الموعد','Done late'],done:['منجزة','Done'],over:['متأخرة','Overdue'],prog:['قيد التنفيذ','In progress'],today:['مستحقة اليوم','Due today'],next:['قادمة','Upcoming']}, sn=s=>_(...SNM[s]);
const SS={skip:['معفاة','Excused'],late:['منجزة','Late'],done:['منجزة','Done'],over:['متأخرة','Overdue'],prog:['جارية','Started'],today:['اليوم','Today'],next:['قادمة','Next']};
const S={tab:'today',who:'all',q:'',freq:'all',rt:'week',off:0,sh:null};
let tasks=[],members=[],cfg={},reports=[],prefs={},ready=false,db,mcp,dl,user,uid=null,admin=true,canW=true,bellSeen=0;
const days=()=>cfg.workdays?.length?cfg.workdays:[0,1,2,3,4];
const dept=()=>_(cfg.dept||'قسم إدارة المعرفة',cfg.deptEn||(cfg.dept&&cfg.dept!=='قسم إدارة المعرفة'?cfg.dept:'Knowledge Management Department'));
const mem=id=>members.find(m=>m.id===id), mn=m=>(en()&&m?.nameEn)||m?.name, nm=id=>mn(mem(id))||_('غير مسندة','Unassigned'), tl=t=>(en()&&t.titleEn)||t.title;
const live=()=>tasks.filter(t=>!t.archived);
const inWho=t=>S.who==='all'||(S.who==='none'?!mem(t.assignee):t.assignee===S.who);
// ---- brand colours
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), toH=a=>'#'+a.map(v=>p2(Math.max(0,Math.min(255,Math.round(v))).toString(16))).join('');
const mix=(a,b,k)=>toH(hx(a).map((v,i)=>v*(1-k)+hx(b)[i]*k));
const lum=h=>{const[r,g,b]=hx(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}, con=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const until=(c,bg,to,min)=>{for(let k=0;k<=1;k+=.05){const m=mix(c,to,k);if(con(m,bg)>=min)return m}return to};
const okHex=h=>/^#[0-9a-f]{6}$/i.test(h||'');
function theme(){
  const c=cfg.colors,r=document.documentElement.style,set=(k,v)=>v?r.setProperty(k,v):r.removeProperty(k);
  if(!Array.isArray(c)||c.length<3||!c.every(okHex)){['--tint','--on','--soft','--hero','--hsub','--d','--w','--m'].forEach(k=>set(k));}
  else{
    const lt=until(c[0],'#ffffff','#000000',4.6),dk=until(c[0],'#1c1c1e','#ffffff',6),hero=until(mix(c[0],'#000000',.35),'#ffffff','#000000',8);
    const ring=x=>until(x,hero,'#ffffff',3.2);
    set('--tint',`light-dark(${lt},${dk})`);set('--on',`light-dark(#fff,${mix(dk,'#000000',.88)})`);set('--soft',`light-dark(${mix(lt,'#ffffff',.88)},${mix(dk,'#1c1c1e',.82)})`);
    set('--hero',hero);set('--hsub',mix(hero,'#ffffff',.8));set('--d',ring(c[1]));set('--w',ring(c[2]));set('--m',ring(mix(c[0],'#ffffff',.45)));
  }
  const lg=$('logo');lg.hidden=!/^data:image\//.test(cfg.logo||'');if(!lg.hidden)lg.src=cfg.logo;
}
function readLogo(file){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{
  const w=im.naturalWidth||400,h=im.naturalHeight||400,draw=m=>{const k=Math.min(1,m/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,w*k);c.height=Math.max(1,h*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
  const c=draw(120),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,B={};
  for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const[R,G,Bl]=[d[i],d[i+1],d[i+2]],mx=Math.max(R,G,Bl),mn=Math.min(R,G,Bl),s=mx-mn;if(s<36||mx<40)continue;
    let H=mx===R?(G-Bl)/s:mx===G?2+(Bl-R)/s:4+(R-G)/s;H=((H*60)+360)%360;const k=Math.round(H/18)%20,b=B[k]||(B[k]={n:0,w:0,r:0,g:0,b:0,h:k*18});const q=s/255;b.n++;b.w+=q;b.r+=R*q;b.g+=G*q;b.b+=Bl*q}
  const pick=[];for(const b of Object.values(B).sort((a,b)=>b.w-a.w)){if(pick.length>2)break;if(pick.every(p=>{const x=Math.abs(p.h-b.h);return Math.min(x,360-x)>=30})&&(!pick[0]||b.w>pick[0].w*.02))pick.push(b)}
  const col=pick.map(b=>toH([b.r/b.w,b.g/b.w,b.b/b.w]));const found=col.length;
  if(!col.length)col.push('#30343b');if(col.length<2)col.push(mix(col[0],'#ffffff',.35));if(col.length<3)col.push(mix(col[1],'#ffffff',.55));
  let logo='';for(const m of[220,140,90]){logo=draw(m).toDataURL('image/png');if(logo.length<90000)break}
  ok({colors:col,logo,found})};im.src=r.result};r.readAsDataURL(file)})}
// ---- recurrence: log keys name the period, so moving the due day keeps history
function occs(t,from,to){
  if(!t.start)return[];
  if(t.freq==='once')return t.start>=from&&t.start<=to?[{k:'O',due:t.start}]:[];
  const a=from>t.start?from:t.start,b=t.end&&t.end<to?t.end:to,out=[];
  if(a>b)return out;
  if(t.freq==='daily'){for(let d=a;d<=b;d=add(d,1))if(days().includes(D(d).getDay()))out.push({k:d,due:d})}
  else if(t.freq==='weekly'){for(let w=wk(a);w<=b;w=add(w,7)){const due=add(w,+(t.wd??4));if(due>=a&&due<=b)out.push({k:'W'+w,due})}}
  else for(let m=mo(a);m<=b;m=add(moEnd(m),1)){const e=moEnd(m),x=m.slice(0,8)+p2(t.md||31),due=x>e?e:x;if(due>=a&&due<=b)out.push({k:'M'+m.slice(0,7),due})}
  return out;
}
function st(t,o){
  const l=t.log?.[o.k]||{},p=+l.p||0;
  const s=l.skip?'skip':p>=100?(l.at&&iso(new Date(l.at))>o.due?'late':'done'):o.due<today?'over':p>0?'prog':o.due===today?'today':'next';
  return{t,...o,p,l,s,ok:p>=100&&!l.skip};
}
const run=(l,a,b)=>l.flatMap(t=>occs(t,a,b).map(o=>st(t,o)));
const missed=t=>run([t],add(today,-60),add(today,-1)).filter(o=>o.s==='over');
const pct=l=>{const x=l.filter(o=>o.s!=='skip');return x.length?Math.round(x.reduce((s,o)=>s+o.p,0)/x.length):0};
const ago=s=>s===today?_('اليوم','today'):s===add(today,-1)?_('أمس','yesterday'):s===add(today,1)?_('غدًا','tomorrow'):D(s)>D(add(today,-7))&&D(s)<D(add(today,7))?f(s,{weekday:'long'}):dShort(s);
// ---- writes
const chain={};
function write(key,fx){
  const p=(chain[key]||Promise.resolve()).then(fx);
  chain[key]=p.catch(()=>{});
  return p.then(()=>true,e=>{toast(/invalid_argument|permission-denied/.test(e?.code)?_('ليست لديك صلاحية لهذا التعديل. اطلبها من مدير الموقع.','You do not have permission for this change. Ask the site manager for access.'):/quota_exceeded|resource-exhausted/.test(e?.code)?_('بلغ التخزين حده. أعد المحاولة لاحقًا أو احذف مهام قديمة.','The storage limit was reached. Try later or delete old tasks.'):_('تعذر الحفظ. تحقق من الاتصال وأعد المحاولة.','Could not save. Check your connection and try again.'));return false});
}
const up=(id,d)=>write(id,()=>db.doc('tasks/'+id).update(d));
const setLog=(t,k,x)=>up(t.id,{log:{[k]:{at:Date.now(),by:prefs.me||null,...x}}});
let tt;
function toast(m,label,fx){const e=$('toast');e.textContent=m;if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{e.hidePopover();fx()};e.append(b)}try{e.hidePopover();e.showPopover()}catch{}clearTimeout(tt);tt=setTimeout(()=>{try{e.hidePopover()}catch{}},label?7000:4200)}
// ---- mail
const okMail=s=>/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(s), mails=s=>[...new Set(String(s||'').split(/[\s,;،؛]+/).filter(Boolean))];
const ME=()=>({needs_reauth:_('انتهى تسجيل الدخول إلى Microsoft 365. أعد ربطه من إعدادات Claude ثم الموصلات.','Your Microsoft 365 sign-in expired. Reconnect it in Claude settings, Connectors.'),server_not_connected:_('حساب Microsoft 365 غير مربوط. اربطه من إعدادات Claude ثم الموصلات.','Microsoft 365 is not connected. Connect it in Claude settings, Connectors.'),selection_required:_('لديك أكثر من حساب Microsoft 365. اختر أحدها ثم أعد المحاولة.','You have more than one Microsoft 365 account. Choose one and try again.'),approval_required:_('لم تتم الموافقة على الإرسال، ولم ترسل الرسالة.','Sending was not approved, so nothing was sent.'),consent_required:_('لم تتم الموافقة على الإرسال، ولم ترسل الرسالة.','Sending was not approved, so nothing was sent.'),not_in_manifest:_('لم يسمح لهذا الموقع باستخدام بريدك.','This site is not allowed to use your mailbox.'),blocked_by_policy:_('إرسال البريد غير متاح لحسابك.','Sending email is unavailable for your account.'),rate_limited:_('محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.','Too many attempts. Wait a minute and try again.'),mail_not_set:_('لم يضبط إرسال البريد بعد. أضف بيانات EmailJS في ملف config.js.','Email is not set up yet. Add your EmailJS details to config.js.')});
async function mail(to,subject,body){
  if(!mcp)return _('إرسال البريد غير متاح في هذا العرض. انسخ التقرير بدلًا من ذلك.','Email is unavailable in this view. Copy the report instead.');
  try{await mcp.callTool('Microsoft 365','outlook_send_mail',{to,subject:subject.slice(0,250),body:`<div dir="${_('rtl','ltr')}">${body}</div>`,bodyType:'html'});return''}
  catch(e){return ME()[e?.code]||(e?.code==='tool_error'?_('رفضت خدمة البريد الرسالة: ','The mail service refused the message: ')+String(e.message||'').slice(0,160):_('لم يصل تأكيد الإرسال. راجع مجلد المرسلة قبل إعادة المحاولة.','Sending was not confirmed. Check your Sent folder before trying again.'))}
}
const when=t=>t.freq==='daily'?_('كل يوم عمل','every workday'):t.freq==='weekly'?_('كل ','every ')+wdN(+(t.wd??4)):t.freq==='monthly'?(+(t.md||31)>=31?_('آخر يوم من الشهر','last day of the month'):_('يوم '+t.md+' من الشهر','day '+t.md+' of the month')):dShort(t.start);
const hi=m=>`<p>${_('مرحبًا','Hello')} ${esc(mn(m))}${_('،',',')}</p>`;
const taskMail=(t,k)=>`${hi(mem(t.assignee))}<p>${k}</p><h3>${esc(tl(t))}</h3>${t.notes?`<p>${esc(t.notes)}</p>`:''}<ul><li>${_('التكرار','Repeats')}: ${fn(t.freq)}${sep()}${esc(when(t))}</li><li>${_('الأولوية','Priority')}: ${pr(t.prio)}</li></ul>`;
// ---- alerts
function feed(){
  const mine=t=>admin||!prefs.me||t.assignee===prefs.me,out=[],now=Date.now(),c=sep();
  for(const t of live().filter(mine)){
    const m=missed(t);
    if(m.length){const o=m.at(-1);out.push({ts:D(add(o.due,1)).getTime(),k:'over',id:t.id,key:o.k,h:_('تأخرت: ','Overdue: ')+tl(t),s:nm(t.assignee)+c+_('كان موعدها ','was due ')+ago(o.due)+(m.length>1?c+_('فاتت ','missed ')+nX(m.length):'')})}
    if(t.createdAt>now-14*864e5&&(t.createdBy!==uid||!uid))out.push({ts:t.createdAt,k:'new',id:t.id,h:_('مهمة جديدة: ','New task: ')+tl(t),s:nm(t.assignee)+c+fn(t.freq)+c+when(t)});
    for(const[k,l]of Object.entries(t.log||{}))if(l.p>=100&&!l.skip&&l.at>now-7*864e5&&l.by&&l.by!==prefs.me)out.push({ts:l.at,k:'done',id:t.id,key:k,h:_('أنجزت: ','Done: ')+tl(t),s:nm(l.by)});
  }
  return out.sort((a,b)=>(b.k==='over')-(a.k==='over')||b.ts-a.ts).slice(0,60);
}
// ---- views
function row(o,x={}){
  const{t}=o,sub=[nm(t.assignee),x.sub||(o.s==='late'||o.s==='done'?sn(o.s):t.freq==='daily'?fn('daily'):fn(t.freq)+sep()+ago(o.due))];
  return`<div class="row ${o.ok?'dn':''}" style="--c:${F[t.freq].c}"><button class="ck" data-a="tog" data-id="${esc(t.id)}" data-k="${o.k}" id="ck-${esc(t.id)}-${x.g||''}" aria-pressed="${o.ok}" aria-label="${o.ok?_('إلغاء إنجاز','Mark not done'):_('إنجاز','Mark done')} ${esc(tl(t))}" ${canW?'':'disabled'}><i>${ic('check')}</i></button><button class="open" data-a="open" data-id="${esc(t.id)}" data-k="${o.k}"><b>${esc(tl(t))}</b><small><span class="dot"></span>${sub.map(esc).join(sep())}${t.prio==='high'?` <span class="red">${_('أولوية عالية','High priority')}</span>`:''}${x.late?` <span class="red">${esc(x.late)}</span>`:''}</small>${o.p>0&&!o.ok?`<span class="pb"><i style="width:${o.p}%"></i></span>`:''}</button></div>`;
}
const group=(h,n,rows,extra='')=>rows.length?`<section class="g"><div class="gh"><h2>${h} <span>${n}</span></h2>${extra}</div><div class="card">${rows.join('')}</div></section>`:'';
function chips(){return`<div class="chips" role="group" aria-label="${_('تصفية حسب الموظف','Filter by person')}">${[['all',_('الكل','Everyone')],...(prefs.me&&mem(prefs.me)?[[prefs.me,_('مهامي','My tasks')]]:[]),...members.filter(m=>m.id!==prefs.me).map(m=>[m.id,mn(m)]),...(live().some(t=>!mem(t.assignee))&&members.length?[['none',_('غير مسندة','Unassigned')]]:[])].map(([v,n])=>`<button class="chip" data-a="who" data-v="${esc(v)}" aria-pressed="${S.who===v}">${esc(n)}</button>`).join('')}</div>`}
function vToday(){
  if(!live().length)return welcome();
  const l=live().filter(inWho),ws=wk(today),we=add(ws,6),me=moEnd(today);
  const R=[['daily',run(l.filter(t=>t.freq==='daily'),today,today),_('اليوم','today')],['weekly',run(l.filter(t=>t.freq==='weekly'),ws,we),_('هذا الأسبوع','this week')],['monthly',run(l.filter(t=>t.freq==='monthly'),mo(today),me),_('هذا الشهر','this month')]];
  const over=l.map(t=>[t,missed(t)]).filter(x=>x[1].length).sort((a,b)=>a[1].at(-1).due<b[1].at(-1).due?-1:1);
  const ord=a=>a.filter(o=>o.s!=='skip').sort((x,y)=>x.ok-y.ok||(y.t.prio==='high')-(x.t.prio==='high')||(x.due<y.due?-1:1));
  const week=ord(run(l,add(today,1),we).filter(o=>o.t.freq!=='daily')),mon=ord(run(l,add(we,1),me).filter(o=>o.t.freq==='monthly'||o.t.freq==='once'));
  const td=ord(run(l,today,today)),left=td.filter(o=>!o.ok).length;
  const ring=R.map(([k,o],i)=>{const r=74-i*15,C=2*Math.PI*r,p=pct(o),c=F[k].c;return`<circle cx="85" cy="85" r="${r}" style="stroke:${c}" opacity=".22"/>${p?`<circle cx="85" cy="85" r="${r}" style="stroke:${c}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p/100)}" transform="rotate(-90 85 85)"/>`:''}`}).join('');
  return`<div class="home"><div class="hero"><div class="rings"><svg viewBox="0 0 170 170" role="img" aria-label="${R.map(r=>fn(r[0])+' '+pct(r[1])+'%').join(sep())}">${ring}</svg><div class="leg">${R.map(([k,o,w])=>{const x=o.filter(a=>a.s!=='skip'),d=x.filter(a=>a.ok).length;return`<p><i style="background:${F[k].c}"></i><span>${fn(k)}${sep()}${w}</span><b>${x.length?_(`${d} من ${x.length}`,`${d} of ${x.length}`):_('لا مهام','No tasks')}</b></p>`}).join('')}</div></div>
  <div class="sum"><div><b>${left}</b><span>${_('متبقية اليوم','left today')}</span></div><div class="${over.length?'hot':''}"><b>${over.length}</b><span>${_('متأخرة','overdue')}</span></div><div><b>${l.filter(t=>t.createdAt>Date.now()-7*864e5).length}</b><span>${_('أضيفت آخر 7 أيام','added in 7 days')}</span></div></div></div>
  <div>${chips()}${group(_('متأخرة','Overdue'),over.length,over.slice(0,S.more?999:4).map(([t,m])=>row(m.at(-1),{g:'o',sub:fn(t.freq),late:m.length>1?_('فاتت ','missed ')+nX(m.length)+sep()+_('آخرها ','last ')+ago(m.at(-1).due):_('كان موعدها ','was due ')+ago(m.at(-1).due)})),`<button class="link" data-a="remind">${_('تذكير بالبريد','Email reminder')}</button>`)}${over.length>4?`<button class="link" style="display:block;margin:-16px auto 14px" data-a="more">${S.more?_('عرض أقل','Show fewer'):_('عرض كل المتأخرة','Show all overdue')+' ('+over.length+')'}</button>`:''}${group(_('اليوم','Today'),td.length,td.map(o=>row(o,{g:'t'})))}${!td.length?`<section class="g"><div class="card empty"><h3>${days().includes(D(today).getDay())?_('لا مهام مستحقة اليوم','Nothing due today'):_('اليوم عطلة','Today is a day off')}</h3><p>${_('المهام القادمة تظهر أسفل هذه البطاقة.','Upcoming tasks appear below this card.')}</p></div></section>`:''}${group(_('بقية الأسبوع','Rest of the week'),week.length,week.map(o=>row(o,{g:'w'})))}${group(_('بقية الشهر','Rest of the month'),mon.length,mon.map(o=>row(o,{g:'m'})))}</div></div>`;
}
function welcome(){return`<div class="home"><div class="hero"><div class="rings"><svg viewBox="0 0 170 170" aria-hidden="true">${['d','w','m'].map((c,i)=>`<circle cx="85" cy="85" r="${74-i*15}" style="stroke:var(--${c})" opacity=".45"/>`).join('')}</svg><div><h2>${_('ثلاث حلقات تتابع القسم','Three rings track the department')}</h2><p class="hs" style="margin-top:6px">${_('تمتلئ مع إنجاز مهام اليوم والأسبوع والشهر.','They fill as daily, weekly and monthly tasks get done.')}</p></div></div></div>
<div><h2 style="padding:0 6px 10px">${_('ابدأ من هنا','Start here')}</h2><div class="card steps">${canW?`<button data-a="tpl">${ic('list')}<span><b>${_('اختر من مهام جاهزة لإدارة المعرفة','Pick from ready-made KM tasks')}</b><small>${TPL.length} ${_('مهمة مقترحة، يومية وأسبوعية وشهرية','suggested daily, weekly and monthly tasks')}</small></span></button>`:''}${admin?`<button data-a="member">${ic('user')}<span><b>${_('أضف موظفي القسم','Add your team')}</b><small>${members.length?_('عدد المضافين: ','Added: ')+members.length:_('لإسناد المهام وإرسال التذكيرات','To assign tasks and send reminders')}</small></span></button><button data-a="cfg">${ic('drop')}<span><b>${_('ارفع الشعار وحدد بريد الإدارة','Upload the logo and set the management email')}</b><small>${cfg.to?esc(cfg.to):_('تؤخذ ألوان الموقع من الشعار','The site takes its colours from the logo')}</small></span></button>`:''}</div></div></div>`}
function vTasks(){
  const q=S.q.trim().toLowerCase(),l=live().filter(t=>inWho(t)&&(S.freq==='all'||t.freq===S.freq)&&(!q||[t.title,t.titleEn,t.notes,t.cat,cat(t.cat),nm(t.assignee)].join(' ').toLowerCase().includes(q)));
  const r=t=>{const o=run([t],add(today,-30),today).filter(o=>o.s!=='skip'&&(o.ok||o.due<today));return o.length?Math.round(o.filter(x=>x.ok).length/o.length*100):null};
  return`<div class="bar"><input class="field" id="q" type="search" placeholder="${_('بحث في المهام','Search tasks')}" aria-label="${_('بحث في المهام','Search tasks')}" value="${esc(S.q)}"><div class="seg" role="group" aria-label="${_('التكرار','Repeats')}">${[['all',_('الكل','All')],...fl()].map(([k,n])=>`<button data-a="freq" data-v="${k}" aria-pressed="${S.freq===k}">${n}</button>`).join('')}</div>${chips()}</div>
  ${l.length?Object.keys(F).map(k=>{const g=l.filter(t=>t.freq===k).sort((a,b)=>tl(a).localeCompare(tl(b),lang));return group(fn(k),g.length,g.map(t=>{const p=r(t);return`<div class="row" style="--c:${F[k].c};padding-inline-start:18px"><button class="open" data-a="open" data-id="${esc(t.id)}"><b>${esc(tl(t))}</b><small><span class="dot"></span>${esc([nm(t.assignee),when(t),cat(t.cat)].filter(Boolean).join(sep()))}${t.end&&t.end<today?` <span class="red">${_('متوقفة','Ended')}</span>`:''}</small>${p===null?'':`<small>${_('إنجاز آخر 30 يومًا','Last 30 days')}: ${p}%</small><span class="pb"><i style="width:${p}%"></i></span>`}</button></div>`}))}).join(''):`<div class="card empty"><h3>${_('لا توجد مهام مطابقة','No matching tasks')}</h3><p>${_('غيّر البحث أو التصفية، أو أضف مهمة جديدة.','Change the search or filter, or add a task.')}</p></div>`}
  ${canW?`<div class="acts"><button class="btn" data-a="new">${_('مهمة جديدة','New task')}</button><button class="btn s" data-a="tpl">${_('مهام جاهزة','Ready-made tasks')}</button></div>`:''}`;
}
function rep(){
  let a,b,h;
  if(S.rt==='day'){a=b=add(today,S.off);h=dLong(a)}
  else if(S.rt==='week'){a=add(wk(today),7*S.off);b=add(a,6);h=dShort(a)+_(' إلى ',' to ')+dShort(b)}
  else{const d=D(today);a=iso(new Date(d.getFullYear(),d.getMonth()+S.off,1));b=moEnd(a);h=f(a,{month:'long',year:'numeric'})}
  const all=run(live().filter(inWho),a,b).filter(o=>o.s!=='skip'),ok=all.filter(o=>o.ok),over=all.filter(o=>o.s==='over'),late=all.filter(o=>o.s==='late'),now=all.filter(o=>o.ok||o.due<=today);
  const by=(g,key)=>[...g.reduce((m,o)=>m.set(key(o),[...(m.get(key(o))||[]),o]),new Map())];
  const cnt=x=>({all:x.length,ok:x.filter(o=>o.ok).length,over:x.filter(o=>o.s==='over').length});
  const per=by(all,o=>mem(o.t.assignee)?o.t.assignee:'').map(([id,x])=>({n:nm(id),...cnt(x)})).sort((x,y)=>y.ok/y.all-x.ok/x.all);
  const tk=by(all,o=>o.t.id).map(([,x])=>({t:x[0].t,...cnt(x)}));
  return{a,b,h,all,ok,over,late,now,r:now.length?Math.round(ok.length/now.length*100):0,pend:all.length-ok.length-over.length,per,tk,name:{day:_('التقرير اليومي','Daily report'),week:_('التقرير الأسبوعي','Weekly report'),month:_('التقرير الشهري','Monthly report')}[S.rt],scope:S.who==='all'?'':nm(S.who)};
}
const K=()=>({ok:_('منجزة','Done'),late:_('منها بعد الموعد','Of which late'),pend:_('قيد الانتظار','Pending'),over:_('متأخرة','Overdue')});
function vRep(){
  const R=rep(),last=reports[0],k=K();let c='';
  if(S.rt!=='day'&&R.all.length){
    const ds=[];for(let d=R.a;d<=R.b;d=add(d,1))ds.push([d,R.all.filter(o=>o.due===d)]);
    const mx=Math.max(...ds.map(x=>x[1].length));
    c=`<div class="card pad"><h3 style="margin-bottom:12px">${_('المنجز من المستحق في كل يوم','Done out of due, by day')}</h3><div class="cols">${ds.map(([d,x],i)=>{const n=x.filter(o=>o.ok).length;return`<div title="${esc(dShort(d))}: ${n}/${x.length}">${S.rt==='week'&&x.length?`<span>${n}/${x.length}</span>`:''}<u style="height:${x.length/mx*96}px"><i style="height:${x.length?n/x.length*100:0}%"></i></u><span>${S.rt==='week'?esc(en()?f(d,{weekday:'short'}):f(d,{weekday:'long'}).replace('ال','')):(i%5===0?D(d).getDate():'')}</span></div>`}).join('')}</div></div>`;
  }
  return`<div class="rep"><div class="seg" role="group" aria-label="${_('فترة التقرير','Report period')}">${[['day',fn('daily')],['week',fn('weekly')],['month',fn('monthly')]].map(([k,n])=>`<button data-a="rt" data-v="${k}" aria-pressed="${S.rt===k}">${n}</button>`).join('')}</div>
  <div class="nav"><button class="rnd" data-a="off" data-v="-1" aria-label="${_('الفترة السابقة','Previous period')}">${ic('prev')}</button><h2>${esc(R.h)}</h2><button class="rnd" data-a="off" data-v="1" aria-label="${_('الفترة التالية','Next period')}">${ic('next')}</button></div>${chips()}
  <div class="kpi"><div><b>${R.r}%</b><p class="hs">${R.now.length?_(`أنجز ${R.ok.length} من ${R.now.length} استحقاقًا حتى الآن`,`${R.ok.length} of ${R.now.length} due so far are done`):_('لا استحقاقات حتى الآن في هذه الفترة','Nothing due yet in this period')}</p></div><div class="sum"><div><b>${R.ok.length}</b><span>${k.ok}</span></div><div><b>${R.late.length}</b><span>${k.late}</span></div><div><b>${R.pend}</b><span>${k.pend}</span></div><div class="${R.over.length?'hot':''}"><b>${R.over.length}</b><span>${k.over}</span></div></div></div>
  <div class="acts"><button class="btn" data-a="send">${ic('mail')}${_('إرسال إلى الإدارة','Send to management')}</button><button class="btn s" data-a="xls">${ic('down')}${_('تنزيل Excel','Download Excel')}</button><button class="btn g" data-a="copy">${ic('copy')}${_('نسخ','Copy')}</button></div>
  ${last?`<p class="mute sm">${_('آخر إرسال','Last sent')}: ${esc(last.title)}${sep()}${esc(stamp(last.at))}</p>`:''}
  ${c}<div class="two">${R.per.length?`<div class="card pad"><h3>${_('الإنجاز حسب الموظف','Completion by person')}</h3>${R.per.map(m=>`<div class="mb"><p><span>${esc(m.n)}</span><span class="mute">${m.ok} ${_('من','of')} ${m.all}${m.over?`${sep()}<span class="red">${m.over} ${_('متأخرة','overdue')}</span>`:''}</span></p><div class="pb"><i style="width:${Math.round(m.ok/m.all*100)}%"></i></div></div>`).join('')}</div>`:''}
  ${R.tk.length?`<div class="card pad"><h3>${_('تفصيل المهام','Task breakdown')}</h3><table><thead><tr><th>${_('المهمة','Task')}</th><th>${_('المنجز','Done')}</th><th>${_('متأخر','Overdue')}</th></tr></thead><tbody>${R.tk.map(x=>`<tr><td>${esc(tl(x.t))}<br><span class="mute sm">${esc(nm(x.t.assignee))}${sep()}${fn(x.t.freq)}</span></td><td>${x.ok}/${x.all}</td><td class="${x.over?'red':''}">${x.over}</td></tr>`).join('')}</tbody></table></div>`:`<div class="card empty"><h3>${_('لا مهام في هذه الفترة','No tasks in this period')}</h3><p>${_('اختر فترة أخرى أو أضف مهام للقسم.','Choose another period or add tasks.')}</p></div>`}</div></div>`;
}
function vTeam(){
  const m0=mo(today),c=sep();
  return`<div class="two"><section class="g"><div class="gh"><h2>${_('الموظفون','People')} <span>${members.length}</span></h2>${admin?`<button class="link" data-a="member">${_('إضافة','Add')}</button>`:''}</div>${members.length?`<div class="card">${members.map(m=>{const l=live().filter(t=>t.assignee===m.id),x=run(l,m0,today).filter(o=>o.s!=='skip'&&(o.ok||o.due<today)),ov=l.filter(t=>missed(t).length).length;return`<button class="item" data-a="${admin?'member':'me'}" data-id="${esc(m.id)}"><span class="av">${esc([...String(mn(m)).trim()][0]||'')}</span><span><b>${esc(mn(m))}${m.id===prefs.me?_(' (أنا)',' (me)'):''}</b><small>${esc(m.role||'')}${m.role?c:''}${nT(l.length)}${x.length?c+_('إنجاز الشهر','this month')+` ${Math.round(x.filter(o=>o.ok).length/x.length*100)}%`:''}${ov?`${c}<span class="red">${ov} ${_('متأخرة','overdue')}</span>`:''}</small></span></button>`}).join('')}</div>`:`<div class="card empty"><h3>${_('لم يضف أحد بعد','No one added yet')}</h3><p>${_('أضف الموظفين وبريدهم لإسناد المهام وإرسال التذكيرات.','Add people and their email to assign tasks and send reminders.')}</p>${admin?`<button class="btn" data-a="member">${_('إضافة موظف','Add a person')}</button>`:''}</div>`}</section>
  <section class="g"><div class="gh"><h2>${_('الإعدادات','Settings')}</h2></div><div class="card pad" style="display:grid;gap:14px"><div><p class="mute sm" style="margin-bottom:5px">اللغة / Language</p><div class="seg"><button data-a="lang" data-v="ar" lang="ar" aria-pressed="${!en()}">العربية</button><button data-a="lang" data-v="en" lang="en" aria-pressed="${en()}">English</button></div></div><label style="display:grid;gap:5px"><span class="mute sm">${_('من أنت؟ لتصفية مهامك وتسجيل من أنجز','Who are you? Used to filter your tasks and record who did what')}</span><select class="field" id="meSel"><option value="">${_('لم أحدد','Not set')}</option>${members.map(m=>`<option value="${esc(m.id)}" ${m.id===prefs.me?'selected':''}>${esc(mn(m))}</option>`).join('')}</select></label><div><p class="mute sm">${_('بريد الإدارة','Management email')}</p><p style="overflow-wrap:anywhere">${cfg.to?esc(cfg.to):_('لم يحدد','Not set')}</p></div><div><p class="mute sm">${_('أيام العمل','Workdays')}</p><p>${days().map(wdN).join(c)}</p></div>${admin?`<button class="btn s" data-a="cfg">${_('الشعار والألوان والإعدادات','Logo, colours and settings')}</button>`:''}${HOSTED?`<button class="btn g" data-a="out">${_('تسجيل الخروج','Sign out')}</button>`:''}</div></section></div>`;
}
const TABS=()=>({today:_('اليوم','Today'),tasks:_('المهام','Tasks'),reports:_('التقارير','Reports'),team:_('الفريق','Team')});
function frame(){
  const h=document.documentElement,T=TABS();h.lang=lang;h.dir=_('rtl','ltr');document.title=_('مهام إدارة المعرفة','KM tasks');
  $('title').textContent=T[S.tab];$('date').textContent=S.tab==='today'?dLong(today):dept();
  $('langBtn').textContent=_('EN','ع');$('langBtn').setAttribute('aria-label',_('English','العربية'));$('bell').setAttribute('aria-label',_('الإشعارات','Alerts'));$('addBtn').setAttribute('aria-label',_('مهمة جديدة','New task'));
  document.querySelector('.tabs').setAttribute('aria-label',_('الأقسام','Sections'));
  document.querySelectorAll('.tabs button').forEach(b=>{b.lastElementChild.textContent=T[b.dataset.v];b.dataset.v===S.tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
}
function render(){
  frame();if(!ready)return;theme();
  const a=document.activeElement,id=main.contains(a)?a.id:'',sel=id==='q'?a.selectionStart:0,sc=main.querySelector('.chips')?.scrollLeft;
  if(!['all','none'].includes(S.who)&&!mem(S.who))S.who='all';
  main.innerHTML={today:vToday,tasks:vTasks,reports:vRep,team:vTeam}[S.tab]();
  $('addBtn').hidden=!canW;
  if(sc&&main.querySelector('.chips'))main.querySelector('.chips').scrollLeft=sc;
  if(id&&$(id)){$(id).focus({preventScroll:true});if(id==='q')$(id).setSelectionRange(sel,sel)}
  const n=feed().filter(x=>x.ts>(prefs.seen||0)).length;$('badge').hidden=!n;$('badge').textContent=n>99?'99+':n;
}
// ---- sheets
const head=t=>`<div class="sh"><h2 id="shT">${t}</h2><button class="rnd" data-a="close" aria-label="${_('إغلاق','Close')}">${ic('x')}</button></div>`;
const opt=(l,v)=>l.map(([k,n])=>`<option value="${esc(k)}" ${String(k)===String(v)?'selected':''}>${esc(n)}</option>`).join('');
const segF=(id,l,v)=>`<input type="hidden" id="${id}" value="${esc(v)}"><div class="seg" role="group">${l.map(([k,n])=>`<button type="button" data-a="seg" data-f="${id}" data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('')}</div>`;
const mopt=()=>members.map(m=>[m.id,mn(m)]), optl=()=>_(' (اختياري)',' (optional)');
const V={
  task(x){
    const t=live().find(t=>t.id===x.id);if(!t)return null;
    const past=run([t],add(today,t.freq==='daily'?-14:t.freq==='weekly'?-56:-370),today).slice(-7),nx=run([t],add(today,1),add(today,t.freq==='once'?3660:40))[0],l=nx?[...past,nx]:past;
    if(!l.length)l.push(...run([t],t.start,add(t.start,370)).slice(0,1));
    const o=l.find(o=>o.k===x.k)||l.find(o=>o.due===today)||nx||l.at(-1);if(o)x.k=o.k;
    return head(esc(tl(t)))+`<div class="sb"><p class="mute">${esc([nm(t.assignee),fn(t.freq),when(t),cat(t.cat),_('أولوية '+pr(t.prio),pr(t.prio)+' priority')].filter(Boolean).join(sep()))}</p>${t.notes?`<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(t.notes)}</p>`:''}
    ${o?`<div class="strip" role="group" aria-label="${_('سجل المواعيد','Due date history')}">${l.map(q=>`<button data-a="pick" data-k="${q.k}" aria-pressed="${q.k===o.k}"><i class="${q.s}"></i>${D(q.due).getDate()}/${D(q.due).getMonth()+1}<br>${q.p>0&&!q.ok?q.p+'%':_(...SS[q.s])}</button>`).join('')}</div>
    <div class="card pad"><div style="display:flex;justify-content:space-between;gap:10px"><h3>${esc(dLong(o.due))}</h3><span class="${o.s==='over'?'red':'mute'}">${sn(o.s)}</span></div>${o.ok&&o.l.at?`<p class="mute sm">${_('أنجزت','Done')} ${esc(stamp(o.l.at))}${mem(o.l.by)?sep()+esc(nm(o.l.by)):''}</p>`:''}
    <label class="f" style="margin-top:10px"><span>${_('نسبة الإنجاز','Progress')} <b id="pv">${o.p}%</b></span><input type="range" id="prog" min="0" max="100" step="5" value="${o.p}" ${canW?'':'disabled'}></label><label class="f"><span>${_('ملاحظة على هذا الموعد','Note for this date')}</span><textarea class="field" id="lnote" ${canW?'':'disabled'}>${esc(o.l.note||'')}</textarea></label>
    ${canW?`<div class="acts" style="margin-top:14px"><button class="btn" data-a="tog" data-id="${esc(t.id)}" data-k="${o.k}">${o.ok?_('إلغاء الإنجاز','Mark not done'):_('تم الإنجاز','Mark done')}</button><button class="btn g" data-a="skip">${o.s==='skip'?_('إلغاء الإعفاء','Undo excuse'):_('إعفاء من هذا الموعد','Excuse this date')}</button></div>`:''}</div>`:`<p class="mute">${_('لا مواعيد لهذه المهمة.','This task has no dates.')}</p>`}
    ${canW?`<div class="acts"><button class="btn s" data-a="edit">${_('تعديل','Edit')}</button>${okMail(mem(t.assignee)?.email||'')?`<button class="btn s" data-a="ping">${_('تذكير بالبريد','Email reminder')}</button>`:''}<button class="btn r" data-a="del">${_('حذف','Delete')}</button></div>`:''}</div>`;
  },
  form(x){
    const t=live().find(t=>t.id===x.id)||{},fr=t.freq||x.freq||'daily';
    return head(t.id?_('تعديل المهمة','Edit task'):_('مهمة جديدة','New task'))+`<form class="sb" data-s="form"><label class="f">${_('عنوان المهمة','Task title')}<input class="field" id="fT" dir="auto" required maxlength="160" value="${esc(t.title)}"></label><label class="f">${_('العنوان بالإنكليزية','Title in English')+optl()}<input class="field" id="fTe" dir="ltr" maxlength="160" value="${esc(t.titleEn)}"></label>${segF('fF',fl(),fr)}
    <div class="grid2"><label class="f" data-for="weekly">${_('يوم الاستحقاق','Due day')}<select class="field" id="fW">${opt(days().map(i=>[i,wdN(i)]),t.wd??days().at(-1))}</select></label><label class="f" data-for="monthly">${_('يوم الاستحقاق من الشهر','Due day of the month')}<select class="field" id="fM">${opt([...Array(30)].map((_,i)=>[i+1,i+1]).concat([[31,_('آخر يوم','Last day')]]),t.md||31)}</select></label><label class="f"><span id="fSl"></span><input class="field" type="date" id="fS" required value="${esc(t.start||today)}"></label><label class="f" data-for="daily weekly monthly">${_('تنتهي في','Ends on')+optl()}<input class="field" type="date" id="fE" value="${esc(t.end||'')}"></label>
    <label class="f">${_('المسؤول','Assignee')}<select class="field" id="fA">${opt([['',_('غير مسندة','Unassigned')],...mopt()],t.assignee||x.who||'')}</select></label><label class="f">${_('التصنيف','Category')}<select class="field" id="fC">${opt(CATS.map(c=>[c[0],_(...c)]),t.cat||CATS[0][0])}</select></label></div>
    <div><p class="mute sm" style="margin-bottom:5px">${_('الأولوية','Priority')}</p>${segF('fP',Object.keys(PRN).map(k=>[k,pr(k)]),t.prio||'normal')}</div><label class="f">${_('تفاصيل','Details')+optl()}<textarea class="field" id="fN" dir="auto" maxlength="2000">${esc(t.notes)}</textarea></label>
    <label class="sw"><span>${_('إشعار المسؤول بالبريد','Email the assignee')}<br><small class="mute" id="fXh"></small></span><input type="checkbox" id="fX" ${t.id?'':'checked'}></label><button class="btn">${t.id?_('حفظ التعديل','Save changes'):_('إضافة المهمة','Add task')}</button></form>`;
  },
  tpl(){const have=new Set(live().map(t=>t.title));return head(_('مهام جاهزة لإدارة المعرفة','Ready-made KM tasks'))+`<form class="sb" data-s="tpl"><p class="mute">${_('اختر ما يناسب قسمك. الأسبوعية تستحق في آخر يوم عمل، والشهرية في آخر يوم من الشهر، ويمكن تعديل كل مهمة بعد إضافتها.','Pick what suits your department. Weekly tasks are due on the last workday and monthly ones on the last day of the month. You can edit each one later.')}</p>${['daily','weekly','monthly'].map(k=>`<div><h3 style="padding-bottom:6px">${fn(k)}</h3><div class="card pad" style="padding-block:6px">${TPL.map((x,i)=>x[0]===k?`<label class="sw"><span>${_(x[1],x[3])}${have.has(x[1])?` <small class="mute">(${_('مضافة','added')})</small>`:''}</span><input type="checkbox" id="tp${i}" ${have.has(x[1])?'disabled':'checked'}></label>`:'').join('')}</div></div>`).join('')}<label class="f">${_('إسناد إلى','Assign to')}<select class="field" id="tpA">${opt([['',_('بدون إسناد الآن','No one for now')],...mopt()],prefs.me||'')}</select></label><button class="btn">${_('إضافة المختار','Add selected')}</button></form>`},
  bell(){const l=feed();return head(_('الإشعارات','Alerts'))+`<div class="sb">${window.KM?.canNotify?.()?`<button class="btn" data-a="allow">${_('تفعيل إشعارات المتصفح','Turn on browser notifications')}</button>`:''}${l.some(x=>x.k==='over')?`<button class="btn s" data-a="remind">${_('تذكير المتأخرين بالبريد','Email people with overdue tasks')}</button>`:''}${l.length?`<div class="card">${l.map(x=>`<button class="item ${x.ts>bellSeen?'un':''}" data-a="open" data-id="${esc(x.id)}" data-k="${esc(x.key||'')}"><span class="dot" style="--c:${{over:'#d9342b',new:'var(--tint)',done:'var(--m)'}[x.k]};flex:none"></span><span><b>${esc(x.h)}</b><small>${esc(x.s)}</small></span></button>`).join('')}</div>`:`<div class="card empty"><h3>${_('لا إشعارات','No alerts')}</h3><p>${_('تظهر هنا المهام الجديدة والمتأخرة وما ينجزه الفريق.','New tasks, overdue tasks and what the team completes appear here.')}</p></div>`}</div>`},
  member(x){const m=mem(x.id)||{};return head(m.id?_('بيانات الموظف','Person details'):_('إضافة موظف','Add a person'))+`<form class="sb" data-s="member"><label class="f">${_('الاسم','Name')}<input class="field" id="mN" dir="auto" required maxlength="80" value="${esc(m.name)}"></label><label class="f">${_('الاسم بالإنكليزية','Name in English')+optl()}<input class="field" id="mNe" dir="ltr" maxlength="80" value="${esc(m.nameEn)}"></label><label class="f">${_('البريد الإلكتروني','Email')}<input class="field" id="mE" type="email" dir="ltr" value="${esc(m.email)}">${HOSTED?`<small class="mute" style="color:var(--mute)">${_('يدخل الموظف إلى الموقع بهذا البريد','This person signs in with this email')}</small>`:''}</label><label class="f">${_('الدور','Role')+optl()}<input class="field" id="mR" dir="auto" maxlength="80" value="${esc(m.role)}"></label><button class="btn">${_('حفظ','Save')}</button>${m.id?`<button type="button" class="btn r" data-a="mdel">${_('إزالة من الفريق','Remove from team')}</button>`:''}</form>`},
  cfg(x){const c=x.colors||cfg.colors||['#0b7a75','#ff6f5b','#f7bf2f'],lg=x.logo??cfg.logo;return head(_('الإعدادات','Settings'))+`<form class="sb" data-s="cfg"><div class="card pad" style="display:grid;gap:12px"><h3>${_('الشعار والألوان','Logo and colours')}</h3>${/^data:image\//.test(lg||'')?`<img src="${esc(lg)}" alt="" style="max-height:72px;max-width:200px;justify-self:start;background:#fff;border-radius:12px;padding:8px">`:''}<label class="btn s" style="cursor:pointer">${ic('drop')}${_('رفع الشعار وأخذ ألوانه','Upload logo and take its colours')}<input type="file" id="cL" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;opacity:0;width:1px;height:1px"></label><div class="grid3">${[_('الأساسي','Main'),_('اليومي','Daily'),_('الأسبوعي','Weekly')].map((n,i)=>`<label class="f">${n}<input type="color" id="cC${i}" value="${okHex(c[i])?c[i]:'#0b7a75'}"></label>`).join('')}</div>${cfg.colors||x.colors?`<button type="button" class="link" data-a="noColors">${_('العودة إلى الألوان الأصلية','Back to the original colours')}</button>`:''}</div>
    <div class="grid2"><label class="f">${_('اسم القسم بالعربية','Department in Arabic')}<input class="field" id="cD" dir="rtl" maxlength="80" value="${esc(cfg.dept||'قسم إدارة المعرفة')}"></label><label class="f">${_('اسم القسم بالإنكليزية','Department in English')}<input class="field" id="cDe" dir="ltr" maxlength="80" value="${esc(cfg.deptEn||'Knowledge Management Department')}"></label></div><label class="f">${_('بريد الإدارة (افصل بين العناوين بفاصلة)','Management email (separate addresses with commas)')}<textarea class="field" id="cT" dir="ltr">${esc(cfg.to||'')}</textarea></label><div><p class="mute sm" style="margin-bottom:5px">${_('أيام العمل','Workdays')}</p><div class="card pad" style="padding-block:4px">${[0,1,2,3,4,5,6].map(i=>`<label class="sw"><span>${wdN(i)}</span><input type="checkbox" id="cW${i}" ${days().includes(i)?'checked':''}></label>`).join('')}</div></div><button class="btn">${_('حفظ','Save')}</button></form>`},
  send(){const R=rep();return head(_('إرسال التقرير','Send report'))+`<form class="sb" data-s="send"><label class="f">${_('إلى','To')}<textarea class="field" id="sT" dir="ltr" required>${esc(cfg.to||'')}</textarea></label><label class="f">${_('الموضوع','Subject')}<input class="field" id="sS" maxlength="200" required value="${esc([R.name,dept(),R.h].join(sep()))}"></label><label class="f">${_('رسالة قبل التقرير','Message before the report')+optl()}<textarea class="field" id="sN" dir="auto"></textarea></label><div><p class="mute sm" style="margin-bottom:6px">${_('محتوى التقرير','Report content')}</p><div class="card pad" style="max-height:300px;overflow:auto">${repHtml(R)}</div></div><p class="mute sm">${HOSTED?_('يرسل من حساب البريد المربوط في EmailJS.','Sent from the mailbox connected in EmailJS.'):_('يرسل من بريدك في Outlook ويحفظ في المرسلة.','Sent from your Outlook mailbox and saved in Sent Items.')}</p><button class="btn" id="sB">${ic('mail')}${_('إرسال الآن','Send now')}</button></form>`},
  remind(){const g=remindList();return head(_('تذكير بالمهام المتأخرة','Overdue reminder'))+`<form class="sb" data-s="remind">${g.length?`<p class="mute">${_('تصل رسالة واحدة لكل موظف تضم مهامه المتأخرة.','Each person gets one email listing their overdue tasks.')}</p><div class="card pad" style="padding-block:6px">${g.map(({m,l})=>`<label class="sw"><span>${esc(mn(m))}<br><small class="mute">${okMail(m.email||'')?l.length+_(' متأخرة',' overdue'):_('لا بريد مسجل','No email on file')}</small></span><input type="checkbox" id="rm-${esc(m.id)}" ${okMail(m.email||'')?'checked':'disabled'}></label>`).join('')}</div><button class="btn" id="rB">${_('إرسال التذكير','Send reminder')}</button>`:`<div class="card empty"><h3>${_('لا مهام متأخرة مسندة لموظف','No overdue tasks assigned to anyone')}</h3><p>${_('أسند المهام المتأخرة إلى موظف حتى يمكن تذكيره.','Assign overdue tasks to someone to remind them.')}</p></div>`}</form>`}
};
const remindList=()=>members.map(m=>({m,l:live().filter(t=>t.assignee===m.id).map(t=>[t,missed(t)]).filter(x=>x[1].length)})).filter(x=>x.l.length);
function open(k,x={}){S.sh={k,x};draw();if(!sheet.open&&S.sh)sheet.showModal();sheet.scrollTop=0}
function draw(){if(!S.sh)return;const h=V[S.sh.k](S.sh.x);if(!h)return close();const y=sheet.scrollTop;sheet.innerHTML=h;sheet.scrollTop=y;if(S.sh.k==='form')syncForm()}
function close(){S.sh=null;if(sheet.open)sheet.close()}
sheet.addEventListener('close',()=>{S.sh=null});
sheet.addEventListener('click',e=>{if(e.target===sheet)close()});
function syncForm(){
  const v=$('fF').value,a=mem($('fA').value),ok=okMail(a?.email||'');
  sheet.querySelectorAll('[data-for]').forEach(e=>e.hidden=!e.dataset.for.split(' ').includes(v));
  $('fSl').textContent=v==='once'?_('تاريخ الاستحقاق','Due date'):_('تبدأ من','Starts on');
  $('fX').disabled=!ok;$('fXh').textContent=!a?_('اختر مسؤولًا أولًا','Choose an assignee first'):ok?_('ترسل إلى ','Sent to ')+a.email:_('لا بريد مسجل لهذا الموظف','No email on file for this person');
}
// ---- report output
function repHtml(R){
  const k=K(),dir=_('rtl','ltr'),al=_('right','left');
  const T=(h,r)=>`<table border="1" cellpadding="6" cellspacing="0" dir="${dir}"><thead><tr>${h.map(x=>`<th align="${al}">${x}</th>`).join('')}</tr></thead><tbody>${r.map(c=>`<tr>${c.map(x=>`<td align="${al}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const tN=_('المهمة','Task'),aN=_('المسؤول','Assignee'),dN=_('المنجز','Done'),rN=_('المطلوب','Required');
  return`<h3>${esc(R.name)}: ${esc(R.h)}${R.scope?sep()+esc(R.scope):''}</h3><p>${_('نسبة الإنجاز من المستحق حتى الآن','Completion of what is due so far')}: <b>${R.r}%</b></p>${T([k.ok,k.late,k.pend,k.over],[[R.ok.length,R.late.length,R.pend,R.over.length]])}${R.per.length?`<h4>${_('حسب الموظف','By person')}</h4>`+T([_('الموظف','Person'),dN,rN,k.over],R.per.map(m=>[m.n,m.ok,m.all,m.over])):''}${R.over.length?`<h4>${_('المهام المتأخرة','Overdue tasks')}</h4>`+T([tN,aN,_('الموعد','Due'),_('الإنجاز','Progress')],R.over.map(o=>[tl(o.t),nm(o.t.assignee),dShort(o.due),o.p+'%'])):''}${R.tk.length?`<h4>${_('تفصيل المهام','Task breakdown')}</h4>`+T([tN,aN,_('التكرار','Repeats'),dN,rN],R.tk.map(x=>[tl(x.t),nm(x.t.assignee),fn(x.t.freq),x.ok,x.all])):''}`;
}
function repText(R){const k=K(),c=sep();return[R.name+c+dept(),R.h,_('نسبة الإنجاز','Completion')+': '+R.r+'%',[[k.ok,R.ok],[k.late,R.late],[k.over,R.over]].map(([n,l])=>n+' '+l.length).concat(k.pend+' '+R.pend).join(c),'',_('حسب الموظف:','By person:'),...R.per.map(m=>`- ${m.n}: ${m.ok}/${m.all}${m.over?c+k.over+' '+m.over:''}`),...(R.over.length?['',_('المهام المتأخرة:','Overdue tasks:'),...R.over.map(o=>`- ${tl(o.t)} (${nm(o.t.assignee)}${c}${dShort(o.due)})`)]:[])].join('\n')}
function lib(){return window.XLSX?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=r;s.onerror=j;document.head.append(s)})}
async function xls(){
  if(!dl)return toast(_('التنزيل غير متاح في هذا العرض.','Downloads are unavailable in this view.'));
  const R=rep(),k=K(),dN=_('المنجز','Done'),rN=_('المطلوب','Required');
  try{await lib()}catch{return toast(_('تعذر تحميل أداة Excel. تحقق من الاتصال.','Could not load the Excel tool. Check your connection.'))}
  const wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:!en()}]};
  const sh=(n,r,w)=>{const s=XLSX.utils.aoa_to_sheet(r);s['!cols']=w.map(x=>({wch:x}));XLSX.utils.book_append_sheet(wb,s,n);return s};
  sh(_('الملخص','Summary'),[[R.name,dept()],[_('الفترة','Period'),R.h],[_('نسبة الإنجاز','Completion'),R.r/100],[k.ok,R.ok.length],[k.late,R.late.length],[k.pend,R.pend],[k.over,R.over.length],[],[_('الموظف','Person'),dN,rN,k.over],...R.per.map(m=>[m.n,m.ok,m.all,m.over])],[26,34,12,12]).B3.z='0%';
  sh(_('التفاصيل','Details'),[[_('المهمة','Task'),_('المسؤول','Assignee'),_('التكرار','Repeats'),_('التصنيف','Category'),_('الأولوية','Priority'),_('الموعد','Due'),_('الحالة','Status'),_('الإنجاز %','Progress %'),_('تاريخ الإنجاز','Done on'),_('ملاحظة','Note')],...R.all.map(o=>[tl(o.t),nm(o.t.assignee),fn(o.t.freq),cat(o.t.cat),pr(o.t.prio),o.due,sn(o.s),o.p,o.ok&&o.l.at?iso(new Date(o.l.at)):'',o.l.note||''])],[46,18,12,24,10,12,16,11,14,36]);
  try{await dl.save({filename:`${_('تقرير المهام','Task report')} ${R.a}.xlsx`,data:new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})])});toast(_('تم تجهيز الملف','File ready'))}
  catch(e){if(e?.code!=='declined')toast(_('تعذر تنزيل الملف.','Could not download the file.'))}
}
// ---- actions
const find=id=>tasks.find(t=>t.id===id), UNDO=()=>_('تراجع','Undo');
const A={
  tab(d){S.tab=d.v;render();scrollTo(0,0)},who(d){S.who=d.v;render()},freq(d){S.freq=d.v;render()},rt(d){S.rt=d.v;S.off=0;render()},off(d){S.off+=+d.v;render()},
  lang(d){lang=d.v||_('en','ar');try{localStorage.setItem('km-lang',lang)}catch{}render();dispatchEvent(new Event('km-lang'))},
  close,more(){S.more=!S.more;render()},new(){open('form',{who:mem(S.who)?S.who:''})},tpl(){open('tpl')},member(d){open('member',{id:d.id})},cfg(){open('cfg')},send(){open('send')},remind(){open('remind')},xls,
  me(d){savePrefs({me:d.id})},out(){window.KM.signOut()},allow(){window.KM.allow().then(draw)},
  noColors(){S.sh.x.colors=null;close();write('cfg',()=>db.doc('settings/main').set({...cfg,colors:null})).then(ok=>ok&&toast(_('عادت الألوان الأصلية','Original colours restored')))},
  open(d){open('task',{id:d.id,k:d.k})},pick(d){S.sh.x.k=d.k;draw()},edit(){open('form',{id:S.sh.x.id})},
  bell(){bellSeen=prefs.seen||0;open('bell');savePrefs({seen:Date.now()})},
  tog(d){const t=find(d.id);if(!t)return;const was=t.log?.[d.k]||{},on=(+was.p||0)<100;setLog(t,d.k,{p:on?100:0,skip:false}).then(ok=>ok&&on&&toast(_('أنجزت: ','Done: ')+tl(t),UNDO(),()=>setLog(t,d.k,{p:+was.p||0,skip:!!was.skip})))},
  skip(){const{id,k}=S.sh.x,t=find(id);setLog(t,k,{skip:!t.log?.[k]?.skip})},
  del(){const id=S.sh.x.id;close();up(id,{archived:true}).then(ok=>ok&&toast(_('حذفت المهمة','Task deleted'),UNDO(),()=>up(id,{archived:false})))},
  async ping(d,b){const t=find(S.sh.x.id),m=mem(t.assignee);b.disabled=true;const e=await mail([m.email],_('تذكير: ','Reminder: ')+tl(t),taskMail(t,missed(t).length?_('هذه المهمة متأخرة عن موعدها، ونحتاج إلى إنجازها أو معرفة ما يعيقها.','This task is past its due date. Please complete it or tell us what is holding it up.'):_('تذكير بهذه المهمة المسندة إليك.','A reminder about this task assigned to you.')));b.disabled=false;toast(e||_('أرسل التذكير إلى ','Reminder sent to ')+mn(m))},
  seg(d,b){$(d.f).value=d.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(d.f==='fF')syncForm()},
  mdel(){const id=S.sh.x.id,m={...mem(id)};delete m.id;close();write('m'+id,()=>db.doc('members/'+id).delete()).then(ok=>ok&&toast(_('أزيل '+m.name+'، ومهامه صارت غير مسندة',(m.nameEn||m.name)+' removed. Their tasks are now unassigned'),UNDO(),()=>write('m'+id,()=>db.doc('members/'+id).set(m))))},
  async copy(){try{await navigator.clipboard.writeText(repText(rep()));toast(_('نسخ التقرير','Report copied'))}catch{toast(_('منع المتصفح النسخ','The browser blocked copying'))}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(!ready&&!['close','lang'].includes(b.dataset.a))return toast(_('ما زالت البيانات قيد التحميل','Data is still loading'));A[b.dataset.a](b.dataset,b)});
function savePrefs(x){prefs={...prefs,...x};try{localStorage.setItem('km-prefs',JSON.stringify(prefs))}catch{}render();if(db&&uid&&canW)write('prefs',()=>db.doc('data/users/'+uid+'/prefs').set(prefs))}
const Q={
  async form(){
    const x=S.sh.x,v=i=>$(i).value,fr=v('fF'),old=find(x.id),t={title:v('fT').trim(),titleEn:v('fTe').trim(),freq:fr,start:v('fS'),end:fr==='once'?'':v('fE'),wd:+v('fW'),md:+v('fM'),assignee:v('fA'),cat:v('fC'),prio:v('fP'),notes:v('fN').trim()};
    if(!t.title)return toast(_('اكتب عنوان المهمة','Enter a task title'));if(t.end&&t.end<t.start)return toast(_('تاريخ النهاية قبل البداية','The end date is before the start'));
    const send=$('fX').checked&&!$('fX').disabled,m=mem(t.assignee),done=old?_('حفظ التعديل','Changes saved'):_('أضيفت المهمة','Task added');
    if(old&&old.freq!==fr&&fr!=='once'&&t.start<today)t.start=today;
    const id=old?.id||db.collection('tasks').doc().id;
    if(!await(old?up(id,t):write(id,()=>db.doc('tasks/'+id).set({...t,createdAt:Date.now(),createdBy:uid,log:{}}))))return;
    close();toast(done);
    if(send&&m){const e=await mail([m.email],(old?_('تحديث مهمة: ','Task updated: '):_('مهمة جديدة: ','New task: '))+tl(t),taskMail(t,old?_('عدلت مهمة مسندة إليك، وهذه تفاصيلها الآن.','A task assigned to you was changed. Here are its details now.'):_('أسندت إليك مهمة جديدة في ','You have a new task in ')+esc(dept())+'.'));toast(e?done+'. '+e:done+sep()+_('وأرسل إشعار إلى ','and an email went to ')+mn(m))}
  },
  async tpl(){const l=TPL.filter((x,i)=>$('tp'+i).checked&&!$('tp'+i).disabled),a=$('tpA').value;if(!l.length)return toast(_('اختر مهمة واحدة على الأقل','Choose at least one task'));let n=0;for(const x of l){const id=db.collection('tasks').doc().id;if(!await write(id,()=>db.doc('tasks/'+id).set({title:x[1],titleEn:x[3],freq:x[0],start:today,end:'',wd:days().at(-1),md:31,assignee:a,cat:CATS[x[2]][0],prio:'normal',notes:'',createdAt:Date.now(),createdBy:uid,log:{}})))break;n++}if(n){close();toast(_('عدد المهام المضافة: ','Tasks added: ')+n)}},
  async member(){const n=$('mN').value.trim(),e=$('mE').value.trim();if(!n)return toast(_('اكتب الاسم','Enter a name'));if(e&&!okMail(e))return toast(_('تحقق من البريد الإلكتروني','Check the email address'));const id=S.sh.x.id||db.collection('members').doc().id;if(await write('m'+id,()=>db.doc('members/'+id).set({name:n,nameEn:$('mNe').value.trim(),email:e,role:$('mR').value.trim()}))){close();toast(_('حفظت بيانات ','Saved ')+n)}},
  async cfg(){const x=S.sh.x,to=mails($('cT').value),bad=to.find(x=>!okMail(x)),w=[0,1,2,3,4,5,6].filter(i=>$('cW'+i).checked);if(bad)return toast(_('عنوان غير صحيح: ','Invalid address: ')+bad);if(!w.length)return toast(_('اختر يوم عمل واحدًا على الأقل','Choose at least one workday'));if(await write('cfg',()=>db.doc('settings/main').set({dept:$('cD').value.trim(),deptEn:$('cDe').value.trim(),to:to.join(', '),workdays:w,colors:x.colors||cfg.colors||null,logo:x.logo??cfg.logo??''}))){close();toast(_('حفظت الإعدادات','Settings saved'))}},
  async send(){const to=mails($('sT').value),bad=to.find(x=>!okMail(x)),R=rep(),s=$('sS').value,n=$('sN').value.trim(),b=$('sB');if(!to.length||bad)return toast(bad?_('عنوان غير صحيح: ','Invalid address: ')+bad:_('أدخل بريد الإدارة','Enter the management email'));b.disabled=true;const e=await mail(to,s,(n?`<p>${esc(n).replace(/\n/g,'<br>')}</p>`:'')+repHtml(R));b.disabled=false;if(e)return toast(e);close();toast(_('أرسل التقرير إلى ','Report sent to ')+to.join(sep()));write('rep',()=>db.collection('reports').add({at:Date.now(),title:R.name+sep()+R.h,by:uid}))},
  async remind(){const g=remindList().filter(({m})=>$('rm-'+m.id)?.checked),b=$('rB');if(!g.length)return;b.disabled=true;let n=0,err='';for(const{m,l}of g){err=await mail([m.email],_('تذكير بمهام متأخرة','Overdue tasks reminder')+sep()+dept(),`${hi(m)}<p>${_('هذه مهام تجاوزت موعدها. أنجزها أو أخبرنا بما يعيقها حتى نساعدك.','These tasks are past their due date. Please complete them, or tell us what is in the way so we can help.')}</p><ul>${l.map(([t,o])=>`<li><b>${esc(tl(t))}</b>: ${_('كان موعدها','was due')} ${esc(dShort(o.at(-1).due))}</li>`).join('')}</ul>`);if(err)break;n++}b.disabled=false;if(!err)close();toast(err?(n?_(`أرسل ${n} من ${g.length}. `,`${n} of ${g.length} sent. `):'')+err:_('أرسل التذكير إلى ','Reminder sent to ')+g.map(x=>mn(x.m)).join(sep()))}
};
document.addEventListener('submit',e=>{const s=e.target.dataset.s;if(!s)return;e.preventDefault();Q[s]?.()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){S.q=t.value;render()}else if(t.id==='prog')$('pv').textContent=t.value+'%';snap()});
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='meSel')savePrefs({me:t.value});else if(t.id==='fA')syncForm();else if(t.id==='prog'){t.blur();setLog(find(S.sh.x.id),S.sh.x.k,{p:+t.value,skip:false})}else if(t.id==='lnote')up(S.sh.x.id,{log:{[S.sh.x.k]:{note:t.value.trim().slice(0,1000)}}});
  else if(/^cC\d$/.test(t.id))S.sh.x.colors=[0,1,2].map(i=>$('cC'+i).value);
  else if(t.id==='cL'&&t.files[0]){const x=S.sh.x;try{const r=await readLogo(t.files[0]);if(S.sh?.x!==x)return;x.colors=r.colors;x.logo=r.logo;const keep=fields();draw();put(keep.filter(([i])=>!/^cC|^cL/.test(i)));toast(r.found?_('أخذت الألوان من الشعار. اضغط حفظ لتطبيقها.','Colours taken from the logo. Press Save to apply them.'):_('الشعار بلا ألوان واضحة. اختر الألوان يدويًا.','The logo has no clear colours. Choose them by hand.'))}catch{toast(_('تعذر قراءة الصورة. استخدم PNG أو JPG.','Could not read the image. Use PNG or JPG.'))}}});
// ---- survive a page update
const hot=window.claude?.hot;
const fields=()=>[...sheet.querySelectorAll('[id]')].filter(e=>'value'in e&&e.tagName!=='BUTTON'&&e.type!=='file').map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]);
const put=v=>{for(const[i,x]of v){const e=$(i);if(!e)continue;if(x===!!x)e.checked=x;else e.value=x}};
const grab=()=>({S:{...S},v:S.sh&&sheet.querySelector('form')?fields():[]});
function snap(){hot?.snapshot?.(grab)}
let back=null;
function restore(){if(!back)return;const{sh,...r}=back.S||{};Object.assign(S,r);const v=back.v||[];back=null;render();if(sh&&V[sh.k]){open(sh.k,sh.x);put(v);sheet.querySelectorAll('[data-a=seg]').forEach(b=>b.setAttribute('aria-pressed',$(b.dataset.f).value===b.dataset.v));if(sh.k==='form')syncForm()}}
// ---- boot
const note=m=>{$('note').hidden=!m;$('note').textContent=m||''};
function refresh(){render();if(S.sh&&['task','bell'].includes(S.sh.k)&&!sheet.querySelector('textarea:focus,input:active'))draw()}
async function start(h){
  back=h?.S?h:null;snap();frame();
  try{prefs=JSON.parse(localStorage.getItem('km-prefs'))||{}}catch{}
  if(!window.claude?.use){note(_('افتح الموقع من رابطه في claude.ai لتحميل البيانات.','Open the site from its claude.ai link to load data.'));return}
  claude.use('mcp').then(x=>mcp=x,()=>{});claude.use('downloads').then(x=>dl=x,()=>{});
  let slow;const wait=()=>slow=setTimeout(()=>note(_('تأخر الوصول إلى البيانات. تحقق من الاتصال، وستظهر تلقائيًا عند عودته.','Data is taking long to load. Check your connection. It will appear by itself once back.')),10000);
  if(!HOSTED)wait();
  [db,user]=await Promise.all([claude.use('db').catch(()=>null),claude.use('user').catch(()=>null)]);
  if(!db){clearTimeout(slow);main.innerHTML='';return note(_('تعذر فتح بيانات القسم. سجّل الدخول إلى claude.ai بالحساب الذي وصلك عليه الموقع.','Could not open the department data. Sign in to claude.ai with the account this site was shared with.'))}
  if(HOSTED)wait();
  let mail0='';
  if(user){uid=await user.id();admin=(await user.canEdit())??true;canW=(await user.can('data.write'))??true;mail0=(await user.email?.())||''}
  const got=new Set(),need=3;let first=true;
  const err=()=>{clearTimeout(slow);note(_('انقطع الوصول إلى البيانات. أعد فتح الموقع للمتابعة.','Access to the data was lost. Reopen the site to continue.'))};
  const on=(k,sn)=>{if(!sn.metadata.fromCache||(sn.size||sn.exists))got.add(k);if(!sn.metadata.fromCache){clearTimeout(slow);note('')}if(got.size>=need){const b=!ready&&back;ready=true;b?restore():refresh()}};
  const list=s=>s.docs.map(d=>({...d.data(),id:d.id}));
  db.collection('members').onSnapshot(s=>{members=list(s).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));if(mail0&&!mem(prefs.me)){const m=members.find(m=>(m.email||'').toLowerCase()===mail0.toLowerCase());if(m)prefs={...prefs,me:m.id}}on('m',s)},err);
  db.doc('settings/main').onSnapshot(s=>{cfg=s.data()||{};on('c',s)},err);
  db.collection('tasks').onSnapshot(s=>{
    tasks=list(s);
    if(!first)for(const c of s.docChanges())if(c.type==='added'){const t=c.doc.data();if(t.createdBy!==uid&&t.createdAt>Date.now()-6e5&&(admin||!prefs.me||t.assignee===prefs.me)){const m=_('مهمة جديدة: ','New task: ')+tl(t);toast(m,_('عرض','View'),()=>A.open({id:c.doc.id}));window.KM?.notify?.(m)}}
    if(!s.metadata.fromCache)first=false;on('t',s)},err);
  db.collection('reports').orderBy('at','desc').limit(1).onSnapshot(s=>{reports=list(s);if(S.tab==='reports')render()},()=>{});
  if(uid)db.doc('data/users/'+uid+'/prefs').onSnapshot(s=>{if(s.exists){prefs={...prefs,...s.data()};render()}},()=>{});
}
setInterval(()=>{const n=iso(new Date());if(n!==today){today=n;refresh()}},30000);
hot?.ready?hot.ready(start):start(hot?.data??{});
}
