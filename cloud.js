import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,sendPasswordResetEmail,updatePassword,reauthenticateWithCredential,EmailAuthProvider} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {initializeFirestore,doc,getDoc,setDoc,deleteDoc,collection,onSnapshot,query,where,writeBatch} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const cfg={apiKey:"AIzaSyA1OgxTXxk2J7KzCDl1JQ4bkl_PI1_39P0",authDomain:"clyntec-erp.firebaseapp.com",projectId:"clyntec-erp",storageBucket:"clyntec-erp.firebasestorage.app",messagingSenderId:"334621745072",appId:"1:334621745072:web:b309b26eb3c03c90560075"};
const ACCESS={"customers": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "SalesManager", "Sales", "Accounts"], ["Admin", "Manager", "SalesManager"]], "leads": [["Admin", "Manager", "SalesManager", "Sales"], ["Admin", "Manager", "SalesManager", "Sales"], ["Admin", "Manager", "SalesManager"]], "items": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Stores", "Accounts"], ["Admin"]], "suppliers": [["Admin", "Manager", "Accounts", "Stores"], ["Admin", "Manager", "Accounts", "Stores"], ["Admin"]], "projects": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician"], ["Admin"]], "service": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician"], ["Admin"]], "expenses": [["Admin", "Manager", "Accounts"], ["Admin", "Manager", "Accounts"], ["Admin"]], "employees": [["Admin", "HR", "Manager"], ["Admin", "HR"], ["Admin"]], "leave": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin"]], "worksheets": [["Admin", "Manager", "Coordinator", "Technician"], ["Admin", "Technician"], ["Admin"]], "spares": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin"]], "advances": [["Admin", "HR", "Accounts"], ["Admin", "HR"], ["Admin"]], "payroll": [["Admin", "HR", "Accounts"], ["Admin", "HR", "Accounts"], ["Admin"]], "hrnotes": [["Admin", "HR", "Manager"], ["Admin", "HR", "Manager"], ["Admin"]], "attendance": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin"]], "campaigns": [["Admin", "Manager", "SalesManager", "Sales"], ["Admin", "Manager", "SalesManager"], ["Admin"]], "mktasks": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin"]], "targets": [["Admin", "Manager", "SalesManager", "Sales"], ["Admin", "Manager", "SalesManager"], ["Admin"]], "qdocs": [["Admin", "Manager", "SalesManager", "Sales", "Accounts"], ["Admin", "Manager", "SalesManager", "Sales", "Accounts"], ["Admin"]], "notes": [["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin", "Manager", "Coordinator", "Technician", "Sales", "SalesManager", "Accounts", "Stores", "HR"], ["Admin"]]};
const app=initializeApp(cfg),auth=getAuth(app),db=initializeFirestore(app,{experimentalForceLongPolling:true,useFetchStreams:false},'default'),A=window.__app,gate=window.__gate,DOM='@clyntec-staff.local';
const $=s=>document.querySelector(s),E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let profile=null,creating=false,unsubs=[],timer,pending=[];const synced={};
const toast=m=>{const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),3500)};
const getL=n=>n==='leads'?A.leads:n==='qdocs'?JSON.parse(localStorage.getItem('clyntec:docs')||'[]'):(A.db[n]=A.db[n]||[]);
const setL=(n,a)=>{if(n==='leads')A.setLeads(a);else if(n==='qdocs'){localStorage.setItem('clyntec:docs',JSON.stringify(a));$('#quoteFrame')?.contentWindow?.postMessage('docs','*')}else A.db[n]=a};
const can=(n,k)=>ACCESS[n]?.[k].includes(profile?.role);
/* ---- sign-in screens ---- */
const fail=e=>{window.__cloudReady=true;const c=e?.code||String(e);window.__loader(`Cannot start (${c}).<br>${c==='permission-denied'?'The security rules are not published yet.':c.includes('api-key')||c.includes('operation-not-allowed')?'Email/Password sign-in is not turned on.':'Check the internet connection.'}`,true)};
async function loginScreen(){window.__cloudReady=true;
 let first;try{first=!(await getDoc(doc(db,'meta','setup'))).exists()}catch(e){return fail(e)}
 gate.hidden=false;gate.innerHTML=`<div class="login-card"><aside><h1>Clyntec Business Studio</h1><p>Jobs, customers, stock and invoices in one place.</p><small>Reliable · Scalable · Secure</small></aside><form><img src="logo.webp" alt="Clyntec"><h2>${first?'Create the administrator account':'Welcome back'}</h2>${first?'<label>Username<input name="n" required pattern="[a-z0-9_.]+" title="Lowercase letters and numbers" autocomplete="username"></label>':''}<label>${first?'Email address':'Username or email'}<input name="u" required ${first?'type="email"':''} autocomplete="username"></label><label>Password<input name="p" type="password" required minlength="8" autocomplete="${first?'new-password':'current-password'}"></label><label class="show"><input type="checkbox"> Show password</label><p role="alert"></p><button class="primary-action">${first?'Create account':'Sign in'}</button>${first?'':'<small><a href="#" id="forgot">Forgot password?</a> Staff without an email: ask your administrator.</small>'}</form></div>`;
 const f=gate.querySelector('form'),msg=f.querySelector('p');
 f.querySelector('.show input').onchange=e=>f.p.type=e.target.checked?'text':'password';
 f.querySelector('#forgot')?.addEventListener('click',async e=>{e.preventDefault();if(!f.u.value.includes('@'))return msg.textContent='Type your email address above first.';try{await sendPasswordResetEmail(auth,f.u.value.trim());msg.classList.add('ok');msg.textContent='Reset email sent. Check your inbox.'}catch(x){msg.textContent='Could not send the email.'}});
 f.onsubmit=async e=>{e.preventDefault();msg.classList.remove('ok');msg.textContent='';const bt=f.querySelector('.primary-action'),bl=bt.textContent;bt.disabled=true;bt.textContent='Please wait...';const em=f.u.value.trim().toLowerCase(),email=em.includes('@')?em:em+DOM;
  try{if(first){creating=true;const c=await createUserWithEmailAndPassword(auth,email,f.p.value),b=writeBatch(db);
    b.set(doc(db,'users',c.user.uid),{name:f.n.value.trim().toLowerCase(),role:'Admin',email});b.set(doc(db,'meta','setup'),{at:new Date().toISOString()});await b.commit();creating=false;onUser(c.user)}
   else await signInWithEmailAndPassword(auth,email,f.p.value)}
  catch(x){creating=false;bt.disabled=false;bt.textContent=bl;msg.textContent=first?'Could not create the account: '+x.code:'Username or password is incorrect.'}}}
onAuthStateChanged(auth,u=>{if(creating)return;(u?onUser(u):loginScreen()).catch?.(fail)},fail);
async function onUser(u){window.__cloudReady=true;window.__loader('Signing you in...');let p;try{p=await getDoc(doc(db,'users',u.uid))}catch(e){return fail(e)}
 if(!p.exists()){await signOut(auth);loginScreen();return setTimeout(()=>{const m=gate.querySelector('p[role=alert]');if(m)m.textContent='This account has no staff profile. Ask your administrator.'},50)}
 profile={...p.data(),uid:u.uid};sessionStorage.setItem('clyntec_erp_session',profile.name);
 const wait=[];
 const sub=(q,fn)=>wait.push(new Promise(ok=>unsubs.push(onSnapshot(q,s=>{fn(s);ok()},e=>{console.warn(e.code);ok()}))));
 sub(collection(db,'users'),s=>localStorage.setItem('clyntec_erp_users_v1',JSON.stringify(s.docs.map(d=>({uid:d.id,...d.data()})))));
 window.__loader('Loading your data...');await firstUpload();
 for(const n of Object.keys(ACCESS))if(can(n,0))sub(collection(db,'c_'+n),s=>incoming(n,s));
 sub(profile.role==='Admin'||profile.role==='HR'?collection(db,'c_payslips'):query(collection(db,'c_payslips'),where('username','==',profile.name)),s=>incoming('payslips',s));
 await Promise.race([Promise.all(wait),new Promise(r=>setTimeout(r,8000))]);
 gate.hidden=true;window.__start();
 addEventListener('storage',e=>{if(e.key==='clyntec:docs')schedule()})}
/* ---- data sync ---- */
function incoming(n,s){const prev=synced[n]||{},loc=Object.fromEntries(getL(n).filter(r=>r.id).map(r=>[r.id,r]));
 let arr=s.docs.map(d=>d.data()).map(r=>loc[r.id]&&r.id in prev&&JSON.stringify(loc[r.id])!==prev[r.id]?loc[r.id]:r);
 const ids=new Set(arr.map(r=>r.id)),keep=getL(n).filter(r=>r.id&&!ids.has(r.id)&&!(r.id in prev)&&!r.demo);
 synced[n]=Object.fromEntries(s.docs.map(d=>[d.data().id,JSON.stringify(d.data())]));arr=[...keep,...arr].sort((a,b)=>(b._ts||0)-(a._ts||0));setL(n,arr);clearTimeout(incoming.t);incoming.t=setTimeout(()=>A.refresh(),250)}
const schedule=()=>{clearTimeout(timer);timer=setTimeout(push,400)};
async function push(){if(!profile)return;for(const n of [...Object.keys(ACCESS),'payslips']){if(!(n==='payslips'?profile.role==='Admin':can(n,1)))continue;
  const list=getL(n),s=synced[n]=synced[n]||{};
  for(const r of list){if(r.demo)continue;if(!r.id&&r.user)r.id=r.user;if(!r.id)continue;r._ts=r._ts||Date.now();const k=JSON.stringify(r);
   if(s[r.id]!==k){s[r.id]=k;pending.push(setDoc(doc(db,'c_'+n,r.id),JSON.parse(k)).catch(e=>toast('Not saved to the cloud ('+n+'): '+e.code)))}}
  if(can(n,2)||profile.role==='Admin')for(const id of Object.keys(s))if(!list.some(r=>r.id===id)){delete s[id];pending.push(deleteDoc(doc(db,'c_'+n,id)).catch(()=>{}))}}}
async function firstUpload(){if(profile.role!=='Admin')return;const m=doc(db,'meta','imported');if((await getDoc(m)).exists())return;
 const has=['customers','items','suppliers','leads','service','employees'].some(n=>getL(n).some(r=>!r.demo));
 if(has&&confirm('Upload the records saved in this browser to the cloud now? Do this once, on the computer that has your real data.'))await push();
 await setDoc(m,{at:new Date().toISOString(),by:profile.name})}
const sd=window.saveDB;window.saveDB=()=>{sd();schedule()};const pl=window.persistLeads;window.persistLeads=()=>{pl();schedule()};
/* ---- users ---- */
const udlg=document.createElement('dialog');udlg.className='record-form';document.body.append(udlg);
const people=()=>JSON.parse(localStorage.getItem('clyntec_erp_users_v1')||'[]');
window.__signOut=async()=>{clearTimeout(timer);await push();await Promise.all(pending);unsubs.forEach(f=>f());await signOut(auth)};
window.__manageUsers=()=>{const roles=['Admin','Manager','Coordinator','Technician','Sales','SalesManager','Accounts','Stores','HR'];
 udlg.innerHTML=`<h2>Users</h2>${people().map(u=>`<div class="doc-row"><span><b>${E(u.name)}</b> ${E(u.role)}<br><small>${E(u.email||'')}</small></span><span>${u.email&&!u.email.endsWith(DOM)?`<button type="button" data-r="${u.uid}">Send password reset</button>`:''}${u.uid!==profile.uid?`<button type="button" data-d="${u.uid}">Remove access</button>`:'<small>You</small>'}</span></div>`).join('')}<form><h3>Add a user</h3><div class="form-grid"><label>Username<input name="n" required pattern="[a-z0-9_.]+" title="Lowercase letters and numbers"></label><label>Email (optional)<input name="e" type="email"></label><label>Password (8+ characters)<input name="p" type="password" minlength="8" required autocomplete="new-password"></label><label>Role<select name="r">${roles.map(r=>`<option>${r}</option>`).join('')}</select></label></div><menu><button type="button" class="secondary-action">Close</button><button class="primary-action">Add user</button></menu></form>`;
 udlg.querySelector('.secondary-action').onclick=()=>udlg.close();
 udlg.onclick=async e=>{const r=e.target.dataset.r,d=e.target.dataset.d;
  if(r){await sendPasswordResetEmail(auth,people().find(u=>u.uid===r).email);toast('Reset email sent')}
  if(d&&await ask('Remove this person\'s access? Their records stay.',{danger:1,ok:'Remove access'})){await deleteDoc(doc(db,'users',d));setTimeout(window.__manageUsers,600)}};
 udlg.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target,n=f.n.value.trim().toLowerCase();
  if(people().some(u=>u.name===n))return alert('That username is taken.');
  try{const sec=initializeApp(cfg,'s'+Date.now()),sa=getAuth(sec),em=f.e.value.trim().toLowerCase()||n+DOM,c=await createUserWithEmailAndPassword(sa,em,f.p.value);
   await setDoc(doc(db,'users',c.user.uid),{name:n,role:f.r.value,email:em});await signOut(sa);toast('User added');setTimeout(window.__manageUsers,600)}catch(x){alert('Could not add the user: '+x.code)}};
 if(!udlg.open)udlg.showModal()};
const pw=document.createElement('button');pw.type='button';pw.className='topbar-btn';pw.textContent='My password';
pw.onclick=async()=>{const o=await askText('Your current password:',{password:1});if(!o)return;const n=await askText('New password (8 or more characters):',{password:1});if(!n||n.length<8)return tell('The new password needs 8 or more characters.');
 try{await reauthenticateWithCredential(auth.currentUser,EmailAuthProvider.credential(auth.currentUser.email,o));await updatePassword(auth.currentUser,n);toast('Password changed')}catch(e){tell('Could not change it. Check your current password.')}};
document.querySelector('.topbar-right')?.append(pw);
