/* UI dialogs: styled replacements for alert, confirm and prompt */
(function(){const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const d=document.createElement('dialog');d.className='ui-dialog';document.body.append(d);
 const show=(html,fn)=>new Promise(res=>{if(d.open)d.close();d.innerHTML=html;d.returnValue='';d.onclose=()=>res(fn?fn(d.returnValue):d.returnValue);d.showModal()});
 window.ask=(m,o={})=>show(`<form method="dialog"><div class="ui-ico ${o.danger?'bad':''}">${o.danger?'!':'?'}</div><p>${esc(m)}</p><menu><button value="" class="secondary-action">Cancel</button><button value="1" class="${o.danger?'danger-action':'primary-action'}" autofocus>${esc(o.ok||'Yes, continue')}</button></menu></form>`,v=>v==='1');
 window.askText=(m,o={})=>show(`<form method="dialog"><p>${esc(m)}</p><input type="${o.password?'password':'text'}" value="${esc(o.value||'')}" autocomplete="off" autofocus><menu><button value="" class="secondary-action" formnovalidate>Cancel</button><button value="1" class="primary-action">OK</button></menu></form>`,v=>v==='1'?d.querySelector('input').value:null);
 window.tell=m=>show(`<form method="dialog"><div class="ui-ico info">i</div><p>${esc(m)}</p><menu><button value="1" class="primary-action" autofocus>OK</button></menu></form>`);
 window.alert=m=>{tell(m)};})();

const cat$ = id => document.getElementById(id);
const defaultCatalogueLogo = cat$('catCoverLogo').src;
let products = [
 {name:'Kyocera ECOSYS M3560',category:'Printing solutions',description:'Add a short product overview here.',specs:'Add key specifications here, one per line.',priceMode:'on-request',price:'',image:''},
 {name:'Managed Print Services',category:'Business services',description:'Printing support designed around your organisation’s document needs.',specs:'Print monitoring\nService and maintenance\nConsumables management',priceMode:'on-request',price:'',image:''},
 {name:'IT Support & Networking',category:'IT services',description:'Practical IT support and network solutions for business operations.',specs:'IT troubleshooting\nNetwork installation\nOngoing technical support',priceMode:'on-request',price:'',image:''}
];
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function addProduct(){products.push({name:'New product or service',category:'Category',description:'',specs:'',priceMode:'on-request',price:'',image:''});renderEditors();renderCatalogue();}
function removeProduct(i){products.splice(i,1);renderEditors();renderCatalogue();}
function updateProduct(i,key,value){products[i][key]=value;if(key==='priceMode')renderEditors();renderCatalogue();}
function uploadProductImage(i,file){if(!file)return;const reader=new FileReader();reader.onload=()=>{products[i].image=reader.result;renderCatalogue();};reader.readAsDataURL(file);}
function renderEditors(){
 const host=cat$('editors');
 host.innerHTML=products.map((p,i)=>`<div class="product-editor">
  <div class="product-editor-head"><span>Item ${i+1}</span><button type="button" class="btn-danger" style="padding:6px 9px;font-size:11px" onclick="removeProduct(${i})">Remove</button></div>
  <div class="field"><label>Name</label><input value="${esc(p.name)}" oninput="updateProduct(${i},'name',this.value)"></div>
  <div class="field"><label>Category</label><input value="${esc(p.category)}" oninput="updateProduct(${i},'category',this.value)"></div>
  <div class="field"><label>Description</label><textarea oninput="updateProduct(${i},'description',this.value)">${esc(p.description)}</textarea></div>
  <div class="field"><label>Key features / specifications (one per line)</label><textarea oninput="updateProduct(${i},'specs',this.value)">${esc(p.specs)}</textarea></div>
  <div class="field"><label>Price display</label><select onchange="updateProduct(${i},'priceMode',this.value)">
   <option value="on-request" ${(p.priceMode||(!p.price?'on-request':'fixed'))==='on-request'?'selected':''}>Price on request</option>
   <option value="fixed" ${(p.priceMode||(!p.price?'on-request':'fixed'))==='fixed'?'selected':''}>Show a price</option>
   <option value="hide" ${p.priceMode==='hide'?'selected':''}>Hide price</option>
  </select></div>
  <div class="field" style="display:${(p.priceMode||(!p.price?'on-request':'fixed'))==='fixed'?'block':'none'}">
   <label>Price (KES or other currency)</label><input value="${esc(p.price)}" placeholder="e.g. KES 85,000" oninput="updateProduct(${i},'price',this.value)">
  </div>
  <div class="field"><label>Product photo</label><input type="file" accept="image/*" onchange="uploadProductImage(${i},this.files[0])"></div>
 </div>`).join('');
}
function productCard(p){
 return `<article class="product-card">
  <div class="product-photo">${p.image?`<img src="${p.image}" alt="${esc(p.name)}">`:'<span class="photo-placeholder">PRODUCT PHOTO</span>'}</div>
  <div class="product-info"><div class="product-category">${esc(p.category)}</div><h3 class="product-name">${esc(p.name)}</h3><div class="product-desc">${esc(p.description)}</div>
  ${p.specs?`<ul class="product-specs">${p.specs.split(/\r?\n/).filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${p.priceMode==='hide'?'':(p.priceMode==='fixed'&&p.price?`<div class="product-price">${esc(p.price)}</div>`:`<div class="product-price">Price on request</div>`)}</div></article>`;
}
function renderCatalogue(){
 cat$('catPreviewTitle').textContent=cat$('catTitleInput').value;
 cat$('catPreviewSubtitle').textContent=cat$('subtitle').value;
 cat$('catPreviewEdition').textContent=cat$('edition').value;
 const contact=[cat$('phone').value,cat$('email').value].filter(Boolean).join(' · ');
 ['catCoverFooterContact','catAboutFooterContact'].forEach(id=>cat$(id).textContent=contact);
 cat$('catPreviewAbout').textContent=cat$('about').value;
 cat$('catPreviewCtaTitle').textContent=cat$('ctaTitle').value;
 cat$('catPreviewCtaText').textContent=cat$('ctaText').value;
 const perPage=4, pages=[];
 for(let i=0;i<products.length;i+=perPage) pages.push(products.slice(i,i+perPage));
 const holder=cat$('catalogueProductPages');
 holder.innerHTML=pages.map((group,index)=>`<section class="catalogue-page">
  <div class="page-head"><img src="${cat$('catCoverLogo').src}" alt="Clyntec logo"><span>Products & solutions · ${index+1}</span></div>
  <h2 class="section-title">${index===0?'Our solutions':'Our solutions (continued)'}</h2>
  <p class="section-intro">Explore our range of products and services. Contact Clyntec for current availability, specifications and a tailored quotation.</p>
  <div class="product-grid">${group.map(productCard).join('')}</div>
  <div class="catalogue-footer"><span>CLYNTEC HOLDINGS LTD</span><span>${esc(contact)}</span><span>www.clyntec.co.ke</span></div>
 </section>`).join('');
 cat$('cataloguePageCount').textContent=`${pages.length+2} A4 pages · ${products.length} catalogue items`;
}
function saveCatalogueDraft(){
 const fields=['catTitleInput','subtitle','edition','website','email','phone','location','about','ctaTitle','ctaText'];
 const data={fields:Object.fromEntries(fields.map(id=>[id,cat$(id).value])),products,logo:cat$('catCoverLogo').src};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='Clyntec-Catalogue-Draft.json';a.click();URL.revokeObjectURL(url);
}
function loadCatalogueDraft(event){
 const file=event.target.files[0];if(!file)return;
 const reader=new FileReader();reader.onload=()=>{
  try{const data=JSON.parse(reader.result);Object.entries(data.fields||{}).forEach(([id,value])=>{if(cat$(id))cat$(id).value=value;});
   products=Array.isArray(data.products)?data.products:[];if(data.logo){cat$('catCoverLogo').src=data.logo;cat$('catalogueSmallLogo').src=data.logo;}
   renderEditors();renderCatalogue();
  }catch(error){alert('Could not read this catalogue draft.');}
 };reader.readAsText(file);event.target.value='';
}
function printCatalogue(){document.body.classList.remove('print-quote');document.body.classList.add('print-catalogue');window.print();}
function printQuote(){document.body.classList.remove('print-catalogue');document.body.classList.add('print-quote');window.print();}
window.addEventListener('afterprint',()=>document.body.classList.remove('print-catalogue','print-quote'));
['catTitleInput','subtitle','edition','website','email','phone','about','ctaTitle','ctaText','location'].forEach(id=>cat$(id).addEventListener('input',renderCatalogue));
cat$('logoUpload').addEventListener('change',event=>{const file=event.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{cat$('catCoverLogo').src=reader.result;cat$('catalogueSmallLogo').src=reader.result;renderCatalogue();};reader.readAsDataURL(file);});


let invoice=false;const q$=id=>document.getElementById(id);
function money(n){return q$('currency').value+' '+(Number(n)||0).toLocaleString('en-KE',{minimumFractionDigits:2,maximumFractionDigits:2})}
function calculate(){
 let subtotal=0;
 document.querySelectorAll('#items tr').forEach(row=>{
  const quantity=Number(row.querySelector('.qty').value)||0;
  const price=Number(row.querySelector('.rate').value)||0;
  const amount=quantity*price;
  subtotal+=amount;
  row.querySelector('.line-total').textContent=money(amount);
 });
 const discount=Math.min(subtotal,Math.max(0,Number(q$('discount').value)||0));
 const taxable=Math.max(0,subtotal-discount);
 const rate=Math.max(0,Number(q$('vatRate').value)||0)/100;
 let vat=0,total=taxable;
 if(q$('vatOn').checked){
  if(q$('vatInclusive').checked){vat=rate?taxable-taxable/(1+rate):0;}
  else{vat=taxable*rate;total+=vat;}
 }
 q$('subtotal').textContent=money(subtotal);
 q$('taxable').textContent=money(taxable);
 q$('vat').textContent=money(vat);
 q$('total').textContent=money(total);
}
function addRow(){let r=document.createElement('tr');r.innerHTML='<td><input placeholder="Product / service description"></td><td><input class="qty" type="number" min="0" step="any" value="1" oninput="calculate()"></td><td><input class="rate" type="number" min="0" step="0.01" placeholder="0.00" oninput="calculate()"></td><td class="line-total">KES 0.00</td><td class="remove-cell"><button class="remove-row" onclick="removeRow(this)">×</button></td>';q$('items').appendChild(r);calculate()}
function removeRow(b){if(q$('items').rows.length>1){b.closest('tr').remove();calculate()}}
function convertToInvoice(){if(invoice)return;if(!confirm('Convert this quotation to an invoice? All client details, items and amounts will be retained.'))return;invoice=true;q$('quoteDocTitle').textContent='INVOICE';q$('numberLabel').textContent='INVOICE NUMBER';q$('docNo').value=q$('docNo').value.replace(/^CLY-QTN-/i,'CLY-INV-');q$('dateLabel').textContent='Invoice date';q$('expiryLabel').textContent='Payment due date';q$('status').textContent='INVOICE · PAYMENT DUE';q$('totalLabel').textContent='Total due';q$('termsTitle').textContent='Invoice notes';q$('terms').value='• Thank you for choosing Clyntec Enterprises.\\n• Kindly make payment using the details provided below.\\n• Please quote the invoice number when making payment.';q$('convertBtn').textContent='Converted to invoice';q$('convertBtn').disabled=true;document.title='Clyntec | Invoice'}
function newQuote(){if(!confirm('Clear this document and start a new quotation?'))return;invoice=false;document.querySelectorAll('.client input,.details input:not([type=date]),.notes textarea,.panel textarea').forEach(x=>{if(x.id!=='terms')x.value=''});q$('items').innerHTML='';addRow();q$('discount').value=0;q$('vatOn').checked=false;q$('vatInclusive').checked=false;q$('quoteDocTitle').textContent='QUOTATION';q$('numberLabel').textContent='QUOTATION NUMBER';q$('docNo').value='CLY-QTN-001';q$('dateLabel').textContent='Quotation date';q$('expiryLabel').textContent='Valid until';q$('status').textContent='QUOTATION · AWAITING APPROVAL';q$('totalLabel').textContent='Total quoted';q$('termsTitle').textContent='Terms and conditions';q$('terms').value='• This quotation is valid until the date indicated above.\\n• Work will commence upon quotation approval and agreed payment arrangements.\\n• Any additional requirements outside the quoted scope will be communicated and quoted separately.\\n• Delivery and installation timelines will be agreed upon confirmation of the order.';q$('convertBtn').textContent='Convert to invoice';q$('convertBtn').disabled=false;dates();calculate();document.title='Clyntec | Quotation'}
function dates(){let d=new Date(),local=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);q$('docDate').value=local;d.setDate(d.getDate()+14);q$('expiryDate').value=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}dates();calculate();


document.querySelectorAll('.site-nav button').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.site-nav button').forEach(item=>item.classList.toggle('active',item===button));
 document.querySelectorAll('.tool-view').forEach(view=>view.classList.toggle('active',view.id===button.dataset.view));
}));

renderEditors();renderCatalogue();

// Lead tracker — browser-local storage
const LEAD_STORAGE_KEY='clyntec_business_studio_leads_v1';
let leads=[];
try{leads=JSON.parse(localStorage.getItem(LEAD_STORAGE_KEY)||'[]');if(!Array.isArray(leads))leads=[];}catch(e){leads=[];}
const lead$=id=>document.getElementById(id);
function persistLeads(){try{localStorage.setItem(LEAD_STORAGE_KEY,JSON.stringify(leads));}catch(e){alert('Could not save leads in this browser. Export your records or check browser storage settings.');}}
function clearLeadForm(){lead$('leadForm').reset();lead$('leadId').value='';lead$('leadFormTitle').textContent='Add a lead';}
function saveLead(event){event.preventDefault();const id=lead$('leadId').value||('lead-'+Date.now()+'-'+Math.random().toString(36).slice(2,7));const lead={id,company:lead$('leadCompany').value.trim(),contact:lead$('leadContact').value.trim(),phone:lead$('leadPhone').value.trim(),email:lead$('leadEmail').value.trim(),source:lead$('leadSource').value,interest:lead$('leadInterest').value,stage:lead$('leadStage').value,amount:Number(lead$('leadAmount').value)||0,followup:lead$('leadFollowup').value,notes:lead$('leadNotes').value.trim(),updatedAt:new Date().toISOString()};const index=leads.findIndex(x=>x.id===id);if(index>=0)leads[index]=lead;else leads.unshift(lead);persistLeads();clearLeadForm();renderLeads();}
function editLead(id){const l=leads.find(x=>x.id===id);if(!l)return;const map={leadId:'id',leadCompany:'company',leadContact:'contact',leadPhone:'phone',leadEmail:'email',leadSource:'source',leadInterest:'interest',leadStage:'stage',leadAmount:'amount',leadFollowup:'followup',leadNotes:'notes'};Object.entries(map).forEach(([field,key])=>lead$(field).value=l[key]??'');lead$('leadFormTitle').textContent='Update lead';lead$('leadForm').scrollIntoView({behavior:'smooth',block:'start'});}
function deleteLead(id){const l=leads.find(x=>x.id===id);if(!l||!confirm('Delete the lead for '+l.company+'? This cannot be undone.'))return;leads=leads.filter(x=>x.id!==id);persistLeads();renderLeads();}
function renderLeads(){if(!lead$('leadList'))return;const query=(lead$('leadSearch').value||'').toLowerCase().trim(),stage=lead$('leadStageFilter').value,source=lead$('leadSourceFilter').value;const today=new Date();today.setHours(0,0,0,0);const due=leads.filter(l=>l.followup&&new Date(l.followup+'T00:00:00')<=today&& !['Won','Lost'].includes(l.stage)).length;const open=leads.filter(l=>!['Won','Lost'].includes(l.stage));lead$('leadTotal').textContent=leads.length;lead$('leadDue').textContent=due;lead$('leadOpen').textContent=open.length;lead$('leadValue').textContent='KES '+open.reduce((sum,l)=>sum+(Number(l.amount)||0),0).toLocaleString('en-KE',{maximumFractionDigits:0});const filtered=leads.filter(l=>(!stage||l.stage===stage)&&(!source||l.source===source)&&[l.company,l.contact,l.phone,l.email,l.interest,l.notes].join(' ').toLowerCase().includes(query)).sort((a,b)=>(a.followup||'9999-12-31').localeCompare(b.followup||'9999-12-31'));if(!filtered.length){lead$('leadList').innerHTML='<div class="empty-leads">'+(leads.length?'No leads match these filters.':'No leads yet. Add your first prospect using the form.')+'</div>';return;}lead$('leadList').innerHTML=filtered.map(l=>{const isDue=l.followup&&new Date(l.followup+'T00:00:00')<=today&&!['Won','Lost'].includes(l.stage);return `<article class="lead-card"><div class="lead-card-top"><div><h3>${esc(l.company)}</h3><p>${esc(l.contact||'No contact person')} ${l.phone?'· '+esc(l.phone):''}</p></div><span class="stage-pill stage-${l.stage.toLowerCase().replace(/[^a-z]+/g,'-')}">${esc(l.stage)}</span></div><div class="lead-meta"><span><b>Interest:</b> ${esc(l.interest)}</span><span><b>Source:</b> ${esc(l.source)}</span><span><b>Value:</b> KES ${(Number(l.amount)||0).toLocaleString('en-KE')}</span><span class="${isDue?'followup-due':''}"><b>Follow-up:</b> ${l.followup?new Date(l.followup+'T00:00:00').toLocaleDateString('en-KE'):'Not set'}${isDue?' · DUE':''}</span></div>${l.email?`<p class="lead-email">${esc(l.email)}</p>`:''}${l.notes?`<p class="lead-notes">${esc(l.notes)}</p>`:''}<div class="lead-card-actions"><button type="button" class="btn-light" onclick="editLead('${l.id}')">Edit</button><button type="button" class="btn-danger" onclick="deleteLead('${l.id}')">Delete</button></div></article>`;}).join('');}
function exportLeadsCSV(){if(!leads.length){alert('There are no leads to export yet.');return;}const headers=['Company','Contact person','Phone','Email','Source','Interest','Stage','Estimated value KES','Follow-up date','Notes','Last updated'];const keys=['company','contact','phone','email','source','interest','stage','amount','followup','notes','updatedAt'];const cell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const csv=[headers.map(cell).join(','),...leads.map(l=>keys.map(k=>cell(l[k])).join(','))].join('\r\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Clyntec-Lead-Tracker.csv';a.click();URL.revokeObjectURL(url);}

// ERP workspace navigation and compact operational registers
const viewTitles={dashboardView:'Dashboard',leadsView:'CRM & Leads',customersView:'Customers',quotationView:'Quotations & Invoices',catalogueView:'Product Catalogue',itemsView:'Items & Inventory',suppliersView:'Suppliers',projectsView:'Projects & Tasks',serviceView:'Service Desk',expensesView:'Expenses',filesView:'Company Files'};
const DB_KEY='clyntec_erp_registers_v1';
const demoDate=new Date().toISOString().slice(0,10);
const demoDB={
 customers:[{id:'CUS-0001',name:'Demo · Riverside Academy',contact:'Procurement Office',phone:'+254 700 000 101',email:'procurement@example.com',location:'Nairobi',type:'Institution',status:'Active',demo:true},{id:'CUS-0002',name:'Demo · Westlands Business Centre',contact:'Office Administrator',phone:'+254 700 000 102',email:'admin@example.com',location:'Nairobi',type:'Corporate',status:'Active',demo:true}],
 items:[{id:'ITM-0001',name:'Kyocera ECOSYS MFP',category:'Printers',warehouse:'Main Store',qty:2,reorder:1,cost:85000,demo:true},{id:'ITM-0002',name:'Kyocera TK-3160 Toner',category:'Toner & Supplies',warehouse:'Main Store',qty:8,reorder:4,cost:9500,demo:true},{id:'ITM-0003',name:'Cat6 UTP Cable (305m)',category:'Networking',warehouse:'Main Store',qty:1,reorder:2,cost:12500,demo:true}],
 suppliers:[{id:'SUP-0001',name:'Demo · Office Supplies Distributor',contact:'Sales Desk',phone:'+254 711 000 101',email:'sales@example.com',category:'Printing supplies',terms:'Cash / 30 days',status:'Active',demo:true},{id:'SUP-0002',name:'Demo · IT Hardware Wholesaler',contact:'Accounts Desk',phone:'+254 711 000 102',email:'accounts@example.com',category:'IT hardware',terms:'Cash',status:'Active',demo:true}],
 projects:[{id:'PRJ-0001',name:'Demo · Printer deployment',customer:'Riverside Academy',owner:'Technical Team',start:demoDate,due:demoDate,priority:'Normal',status:'In progress',budget:85000,demo:true},{id:'TSK-0002',name:'Demo · CCTV site assessment',customer:'Westlands Business Centre',owner:'Field Team',start:demoDate,due:demoDate,priority:'High',status:'To do',budget:15000,demo:true}],
 service:[{id:'SRV-0001',customer:'Demo · Riverside Academy',equipment:'Kyocera MFP – paper jam',type:'Repair',technician:'Service Team',date:demoDate,priority:'Normal',status:'Open',demo:true},{id:'SRV-0002',customer:'Demo · Westlands Business Centre',equipment:'Network printer setup',type:'Installation',technician:'Technical Team',date:demoDate,priority:'High',status:'In progress',demo:true}],
 expenses:[{id:'EXP-0001',date:demoDate,name:'Demo · Transport for site visit',category:'Transport',paidTo:'Local transport',method:'M-Pesa',reference:'DEMO-001',amount:1200,demo:true},{id:'EXP-0002',date:demoDate,name:'Demo · Office stationery',category:'Office',paidTo:'Stationery shop',method:'Cash',reference:'DEMO-002',amount:2500,demo:true}]
};
let erpDB={...demoDB};try{const saved=JSON.parse(localStorage.getItem(DB_KEY)||'null');if(saved&&typeof saved==='object')erpDB={...demoDB,...saved};}catch(e){}
function saveDB(){try{localStorage.setItem(DB_KEY,JSON.stringify(erpDB));}catch(e){alert('Browser storage is full. Please export a backup.');}}
const schemas={
 customers:{label:'customer',fields:[['name','Customer / company'],['contact','Contact person'],['phone','Phone'],['email','Email'],['location','Location'],['type','Type (Corporate / SME / Institution)'],['status','Status (Active / Inactive)']]},
 items:{label:'item',fields:[['name','Item name'],['category','Category'],['warehouse','Warehouse'],['qty','Quantity on hand'],['reorder','Reorder level'],['cost','Unit cost (KES)']]},
 suppliers:{label:'supplier',fields:[['name','Supplier name'],['contact','Contact person'],['phone','Phone'],['email','Email'],['category','Category'],['terms','Payment terms'],['status','Status']]},
 projects:{label:'project / task',fields:[['name','Project / task name'],['customer','Customer'],['owner','Assigned to'],['start','Start date'],['due','Due date'],['priority','Priority (Low / Normal / High)'],['status','Status (To do / In progress / On hold / Complete)'],['budget','Budget (KES)']]},
 service:{label:'service job',fields:[['customer','Customer'],['equipment','Equipment / issue'],['type','Job type (Repair / Maintenance / Installation / Support)'],['technician','Assigned technician'],['date','Date logged'],['priority','Priority (Low / Normal / High)'],['status','Status (Open / In progress / Waiting / Closed)']]},
 expenses:{label:'expense',fields:[['date','Date'],['name','Expense description'],['category','Category'],['paidTo','Supplier / paid to'],['method','Payment method'],['reference','Payment reference'],['amount','Amount (KES)']]}
};
const fmtKES=n=>'KES '+(Number(n)||0).toLocaleString('en-KE',{maximumFractionDigits:2});
function safeText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderTable(type){const body=document.getElementById(type+'Rows');if(!body)return;const q=(document.getElementById(type+'Search')?.value||'').toLowerCase();const rows=(erpDB[type]||[]).filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));body.innerHTML=rows.length?rows.map(r=>{let cells=[];if(type==='customers')cells=[r.name,r.contact,r.phone,r.email,r.location,r.type,r.status];if(type==='items')cells=[r.id,r.name,r.category,r.warehouse,r.qty,r.reorder,fmtKES(r.cost),Number(r.qty)<=Number(r.reorder)?'Reorder':'In stock'];if(type==='suppliers')cells=[r.name,r.contact,r.phone,r.email,r.category,r.terms,r.status];if(type==='projects')cells=[r.name,r.customer,r.owner,r.start,r.due,r.priority,r.status,fmtKES(r.budget)];if(type==='service')cells=[r.id,r.customer,r.equipment,r.type,r.technician,r.date,r.priority,r.status];if(type==='expenses')cells=[r.date,r.name,r.category,r.paidTo,r.method,r.reference,fmtKES(r.amount)];return '<tr>'+cells.map((v,i)=>'<td>'+safeText(v)+'</td>').join('')+'<td class="row-actions"><button onclick="editRecord(\''+type+'\',\''+r.id+'\')">Edit</button><button class="delete-mini" onclick="deleteRecord(\''+type+'\',\''+r.id+'\')">×</button></td></tr>';}).join(''):'<tr><td colspan="10" class="empty-cell">No records found. Add a new record to get started.</td></tr>';if(type==='items'){const qty=erpDB.items.reduce((a,x)=>a+(Number(x.qty)||0),0),low=erpDB.items.filter(x=>Number(x.qty)<=Number(x.reorder)).length;document.getElementById('stockSummary').innerHTML='<span><b>'+erpDB.items.length+'</b> Stock items</span><span><b>'+qty+'</b> Total units</span><span class="warning-text"><b>'+low+'</b> Reorder alerts</span>';}if(type==='expenses'){const total=erpDB.expenses.reduce((a,x)=>a+(Number(x.amount)||0),0);document.getElementById('expenseSummary').innerHTML='<span><small>Recorded expenses</small><b>'+erpDB.expenses.length+'</b></span><span><small>Total recorded</small><b>'+fmtKES(total)+'</b></span>';}}
function addRecord(type){const schema=schemas[type];const record={id:type.slice(0,3).toUpperCase()+'-'+String(Date.now()).slice(-6)};for(const [key,label] of schema.fields){let val=prompt(label+':','');if(val===null)return;record[key]=['qty','reorder','cost','budget','amount'].includes(key)?Number(val)||0:val.trim();}erpDB[type].unshift(record);saveDB();renderTable(type);renderDashboard();}
function editRecord(type,id){const r=erpDB[type].find(x=>x.id===id);if(!r)return;for(const [key,label] of schemas[type].fields){let val=prompt(label+':',r[key]??'');if(val===null)return;r[key]=['qty','reorder','cost','budget','amount'].includes(key)?Number(val)||0:val.trim();}delete r.demo;saveDB();renderTable(type);renderDashboard();}
function deleteRecord(type,id){return ask('Delete this record? This cannot be undone.',{danger:1,ok:'Delete'}).then(ok=>{if(!ok)return;erpDB[type]=erpDB[type].filter(x=>x.id!==id);saveDB();renderTable(type);if(window.__app)__app.refresh()})}
function csvDownload(name,rows){if(!rows.length){alert('No records to export.');return;}const keys=Object.keys(rows[0]).filter(k=>k!=='demo');const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const csv=[keys.join(','),...rows.map(r=>keys.map(k=>quote(r[k])).join(','))].join('\r\n');const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.href=url;a.download='Clyntec-'+name+'.csv';a.click();URL.revokeObjectURL(url);}
function exportTable(type){csvDownload(type,erpDB[type]);}
function renderDashboard(){const openLeads=leads.filter(l=>!['Won','Lost'].includes(l.stage));document.getElementById('dashLeads').textContent=openLeads.length;document.getElementById('dashCustomers').textContent=erpDB.customers.length;document.getElementById('dashStock').textContent=erpDB.items.reduce((a,x)=>a+(Number(x.qty)||0),0);document.getElementById('dashService').textContent=erpDB.service.filter(x=>x.status!=='Closed').length;const stages=['New','Contacted','Needs assessment','Quotation sent','Negotiation'];document.getElementById('dashPipeline').innerHTML=stages.map(st=>{const n=openLeads.filter(l=>l.stage===st);return '<div class="pipeline-row"><span>'+st+'</span><b>'+n.length+'</b><small>'+fmtKES(n.reduce((a,x)=>a+(Number(x.amount)||0),0))+'</small></div>';}).join('');const today=new Date().toISOString().slice(0,10),due=leads.filter(l=>l.followup&&l.followup<=today&&!['Won','Lost'].includes(l.stage)).slice(0,5);document.getElementById('dashFollowups').innerHTML=due.length?due.map(l=>'<div class="compact-row"><span><b>'+safeText(l.company)+'</b><small>'+safeText(l.contact||'No contact')+'</small></span><em>'+safeText(l.followup)+'</em></div>').join(''):'<div class="empty-cell">No overdue follow-ups. Good work.</div>';}
function backupAllData(){const payload={product:'Clyntec Business Studio',version:2,exportedAt:new Date().toISOString(),leads,registers:erpDB,quotes:{docs:localStorage.getItem('clyntec:docs'),settings:localStorage.getItem('clyntec:settings')}};const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));a.href=url;a.download='Clyntec-ERP-Backup-'+demoDate+'.json';a.click();URL.revokeObjectURL(url);}
function restoreAllData(event){const file=event.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!data.registers||!Array.isArray(data.leads))throw new Error('Invalid backup');erpDB={...demoDB,...data.registers};leads=data.leads;for(const k of ['docs','settings'])if(data.quotes?.[k])localStorage.setItem('clyntec:'+k,data.quotes[k]);document.getElementById('quoteFrame').removeAttribute('src');saveDB();persistLeads();Object.keys(schemas).forEach(renderTable);renderLeads();renderDashboard();alert('Backup restored successfully.');}catch(e){alert('This file is not a valid Clyntec Business Studio backup.');}};reader.readAsText(file);event.target.value='';}
function downloadTemplate(kind){const docs={client:['Customer onboarding form',['Company name','Contact person','Phone','Email','Location','KRA PIN','Billing address','Service interest']],service:['Service report',['Job number','Customer','Equipment model','Serial number','Reported fault','Work carried out','Parts used','Technician','Customer sign-off','Date']],delivery:['Delivery note',['Delivery note number','Customer','Delivery address','Item code','Description','Quantity','Received by','Date']],expense:['Petty cash voucher',['Voucher number','Date','Paid to','Purpose','Amount KES','Payment method','Approved by','Received by']],leave:['Staff leave request',['Employee name','Department','Leave type','Start date','End date','Days requested','Handover notes','Supervisor approval']]};const [title,headers]=docs[kind];const html='<!doctype html><html><head><meta charset="utf-8"><title>'+title+'</title><style>body{font:14px Arial;color:#17324d;margin:35px}h1{color:#073b78}table{border-collapse:collapse;width:100%;margin-top:25px}td{border:1px solid #ccd8e2;padding:12px}td:first-child{font-weight:bold;width:30%;background:#f3f8fc}.foot{margin-top:35px;border-top:1px solid #ccd8e2;padding-top:12px;color:#607488}</style></head><body><h1>CLYNTEC HOLDINGS LTD</h1><h2>'+title+'</h2><table>'+headers.map(h=>'<tr><td>'+h+'</td><td></td></tr>').join('')+'</table><p class="foot">Clyntec Holdings Ltd · www.clyntec.co.ke · info@clyntec.co.ke</p><script>window.onload=()=>window.print()<\/script></body></html>';const a=document.createElement('a'),url=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.href=url;a.download='Clyntec-'+kind+'-template.html';a.click();URL.revokeObjectURL(url);}
document.getElementById('documentGrid').innerHTML=[['client','Customer onboarding form','Capture new customer details and billing information.'],['service','Service report','Record diagnostics, work done and customer sign-off.'],['delivery','Delivery note','Confirm goods delivered and quantities received.'],['expense','Petty cash voucher','Document small cash payments and approvals.'],['leave','Staff leave request','Standard employee leave request and handover.']].map(d=>'<article class="document-card"><span class="document-icon">▤</span><div><h3>'+d[1]+'</h3><p>'+d[2]+'</p></div><button onclick="downloadTemplate(\''+d[0]+'\')">Download template ↓</button></article>').join('');
Object.keys(schemas).forEach(renderTable);renderDashboard();const dateEl=document.getElementById('todayLabel');if(dateEl)dateEl.textContent=new Date().toLocaleDateString('en-KE',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

// Seed clearly labelled demonstration opportunities on a fresh browser profile.
if(leads.length===0){const next=new Date();next.setDate(next.getDate()+2);const nextDate=next.toISOString().slice(0,10);leads=[
{id:'DEMO-LEAD-01',company:'Demo · Nairobi Business School',contact:'Procurement Officer',phone:'+254 700 000 201',email:'procurement@example.com',source:'Field visit',interest:'Managed print services',stage:'Quotation sent',amount:185000,followup:nextDate,notes:'Sample record only — replace with a real prospect.',updatedAt:new Date().toISOString(),demo:true},
{id:'DEMO-LEAD-02',company:'Demo · Westlands Medical Centre',contact:'Administrator',phone:'+254 700 000 202',email:'admin@example.com',source:'Referral',interest:'CCTV & security',stage:'Contacted',amount:95000,followup:demoDate,notes:'Sample record only — replace with a real prospect.',updatedAt:new Date().toISOString(),demo:true},
{id:'DEMO-LEAD-03',company:'Demo · Thika Office Park',contact:'Office Manager',phone:'+254 700 000 203',email:'office@example.com',source:'Website',interest:'Printers & supplies',stage:'New',amount:85000,followup:nextDate,notes:'Sample record only — replace with a real prospect.',updatedAt:new Date().toISOString(),demo:true}
];persistLeads();}
// Render CRM as a compact spreadsheet-style register rather than large cards.
function renderLeads(){if(!lead$('leadList'))return;const query=(lead$('leadSearch').value||'').toLowerCase().trim(),stage=lead$('leadStageFilter').value,source=lead$('leadSourceFilter').value;const today=new Date();today.setHours(0,0,0,0);const due=leads.filter(l=>l.followup&&new Date(l.followup+'T00:00:00')<=today&&!['Won','Lost'].includes(l.stage)).length,open=leads.filter(l=>!['Won','Lost'].includes(l.stage));lead$('leadTotal').textContent=leads.length;lead$('leadDue').textContent=due;lead$('leadOpen').textContent=open.length;lead$('leadValue').textContent=fmtKES(open.reduce((sum,l)=>sum+(Number(l.amount)||0),0));const filtered=leads.filter(l=>(!stage||l.stage===stage)&&(!source||l.source===source)&&[l.company,l.contact,l.phone,l.email,l.interest,l.notes].join(' ').toLowerCase().includes(query)).sort((a,b)=>(a.followup||'9999-12-31').localeCompare(b.followup||'9999-12-31'));lead$('leadList').innerHTML='<div class="table-scroll"><table class="erp-table lead-register"><thead><tr><th>Prospect</th><th>Contact</th><th>Phone</th><th>Interest</th><th>Source</th><th>Stage</th><th>Value (KES)</th><th>Follow-up</th><th></th></tr></thead><tbody>'+ (filtered.length?filtered.map(l=>'<tr><td><b>'+safeText(l.company)+'</b>'+(l.demo?'<small class="demo-label">DEMO</small>':'')+'</td><td>'+safeText(l.contact||'—')+'</td><td>'+safeText(l.phone||'—')+'</td><td>'+safeText(l.interest||'—')+'</td><td>'+safeText(l.source||'—')+'</td><td><span class="stage-pill stage-'+l.stage.toLowerCase().replace(/[^a-z]+/g,'-')+'">'+safeText(l.stage)+'</span></td><td>'+fmtKES(l.amount)+'</td><td class="'+(l.followup&&new Date(l.followup+'T00:00:00')<=today&&!['Won','Lost'].includes(l.stage)?'followup-due':'')+'">'+safeText(l.followup||'—')+'</td><td class="row-actions"><button onclick="editLead(\''+l.id+'\')">Edit</button><button class="delete-mini" onclick="deleteLead(\''+l.id+'\')">×</button></td></tr>').join(''):'<tr><td colspan="9" class="empty-cell">No leads match these filters.</td></tr>')+'</tbody></table></div>';}
renderLeads();renderDashboard();


/* Clyntec ERP reliability and detail-view fixes */
function toggleSidebar(){document.body.classList.toggle('sidebar-collapsed');}
function showView(id){
 const target=document.getElementById(id); if(!target || !target.classList.contains('tool-view')) return;
 document.querySelectorAll('.tool-view').forEach(v=>v.classList.toggle('active',v===target));
 document.querySelectorAll('.side-link').forEach(b=>{const active=b.dataset.view===id;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 const heading=document.getElementById('pageHeading'); if(heading)heading.textContent=viewTitles[id]||'Workspace';
 if(id==='leadsView'){renderLeads();} if(id==='dashboardView'){renderDashboard();}
 document.body.classList.remove('sidebar-collapsed'); window.scrollTo({top:0,behavior:'smooth'});
}
// Keep navigation working even if a browser restores the page from its back-forward cache.
document.querySelectorAll('.side-link[data-view]').forEach(btn=>{btn.type='button';btn.addEventListener('click',e=>{e.preventDefault();showView(btn.dataset.view);});});
function saveLead(event){
 event.preventDefault();
 const id=lead$('leadId').value||('lead-'+Date.now()+'-'+Math.random().toString(36).slice(2,7));
 const lead={id,company:lead$('leadCompany').value.trim(),contact:lead$('leadContact').value.trim(),phone:lead$('leadPhone').value.trim(),email:lead$('leadEmail').value.trim(),source:lead$('leadSource').value,interest:lead$('leadInterest').value,stage:lead$('leadStage').value,amount:Number(lead$('leadAmount').value)||0,followup:lead$('leadFollowup').value,notes:lead$('leadNotes').value.trim(),updatedAt:new Date().toISOString()};
 if(!lead.company){alert('Enter a company or prospect name.');lead$('leadCompany').focus();return;}
 const index=leads.findIndex(x=>x.id===id); if(index>=0)leads[index]=lead;else leads.unshift(lead);
 persistLeads(); clearLeadForm(); renderLeads(); renderDashboard();
}
function renderTable(type){
 const body=document.getElementById(type+'Rows'); if(!body)return;
 const q=(document.getElementById(type+'Search')?.value||'').toLowerCase().trim();
 const rows=(erpDB[type]||[]).filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));
 body.innerHTML=rows.length?rows.map(r=>{
  let cells=[];
  if(type==='customers')cells=[r.name,r.contact,r.phone,r.email,r.location,r.type,r.status];
  if(type==='items')cells=[r.id,r.name,r.category,r.warehouse,r.qty,r.reorder,fmtKES(r.cost),Number(r.qty)<=Number(r.reorder)?'Reorder':'In stock'];
  if(type==='suppliers')cells=[r.name,r.contact,r.phone,r.email,r.category,r.terms,r.status];
  if(type==='projects')cells=[r.name,r.customer,r.owner,r.start,r.due,r.priority,r.status,fmtKES(r.budget)];
  if(type==='service')cells=[r.id,r.customer,r.equipment,r.type,r.technician,r.date,r.priority,r.status];
  if(type==='expenses')cells=[r.date,r.name,r.category,r.paidTo,r.method,r.reference,fmtKES(r.amount)];
  const detail=type==='customers'?`onclick="openRecordDetails('customers','${safeText(r.id)}')" tabindex="0" role="button"`:'';
  return `<tr ${detail} class="${type==='customers'?'clickable-row':''}">${cells.map(v=>`<td>${safeText(v??'—')}</td>`).join('')}<td class="row-actions"><button onclick="event.stopPropagation();editRecord('${type}','${safeText(r.id)}')">Edit</button><button class="delete-mini" onclick="event.stopPropagation();deleteRecord('${type}','${safeText(r.id)}')">×</button></td></tr>`;
 }).join(''):'<tr><td colspan="10" class="empty-cell">No records found. Add a new record to get started.</td></tr>';
 if(type==='items'){const qty=erpDB.items.reduce((a,x)=>a+(Number(x.qty)||0),0),low=erpDB.items.filter(x=>Number(x.qty)<=Number(x.reorder)).length;const el=document.getElementById('stockSummary');if(el)el.innerHTML=`<span><b>${erpDB.items.length}</b> Stock items</span><span><b>${qty}</b> Total units</span><span class="warning-text"><b>${low}</b> Reorder alerts</span>`;}
 if(type==='expenses'){const total=erpDB.expenses.reduce((a,x)=>a+(Number(x.amount)||0),0),el=document.getElementById('expenseSummary');if(el)el.innerHTML=`<span><small>Recorded expenses</small><b>${erpDB.expenses.length}</b></span><span><small>Total recorded</small><b>${fmtKES(total)}</b></span>`;}
}
function openRecordDetails(type,id){
 const record=(erpDB[type]||[]).find(r=>String(r.id)===String(id)); if(!record)return;
 const title=document.getElementById('recordDetailsTitle'),body=document.getElementById('recordDetailsBody'),modal=document.getElementById('recordDetailsModal');
 title.textContent=record.name||record.company||'Customer details';
 const labels={id:'Customer ID',name:'Customer',contact:'Contact person',phone:'Phone',email:'Email',location:'Location',type:'Customer type',status:'Status'};
 body.innerHTML=Object.entries(labels).filter(([key])=>record[key]!==undefined&&record[key]!=='').map(([key,label])=>`<div class="detail-field"><small>${label}</small><b>${safeText(record[key])}</b></div>`).join('');
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
}
function closeRecordDetails(){const modal=document.getElementById('recordDetailsModal');if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeRecordDetails();});
// Ensure all records and totals are refreshed after initial load.
try{Object.keys(schemas).forEach(renderTable);renderLeads();renderDashboard();}catch(error){console.error('Clyntec ERP initial refresh:',error);}


/* Reliable UI bindings: public handlers + delegated navigation. */
(function () {
  document.addEventListener('click', function (event) {
    const nav = event.target.closest('.side-link[data-view]');
    if (nav) {
      event.preventDefault();
      event.stopPropagation();
      if (typeof window.showView === 'function') window.showView(nav.dataset.view);
      return;
    }
    const toggle = event.target.closest('.sidebar-toggle');
    if (toggle) {
      event.preventDefault();
      if (typeof window.toggleSidebar === 'function') window.toggleSidebar();
    }
  }, true);

  document.querySelectorAll('button').forEach(button => {
    if (!button.hasAttribute('type')) button.type = 'button';
  });

  // Classic-script function declarations are exposed on window; assign explicitly for inline controls.
  [
    'showView','toggleSidebar','saveLead','editLead','deleteLead','exportLeadsCSV',
    'addRecord','editRecord','deleteRecord','renderTable','exportTable',
    'backupAllData','restoreAllData','downloadTemplate','openRecordDetails',
    'closeRecordDetails','addProduct','removeProduct','updateProduct',
    'uploadProductImage','renderCatalogue','renderEditors'
  ].forEach(name => {
    if (typeof window[name] === 'function') window[name] = window[name];
  });
})();

(function(){
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
try{fmtKES;erpDB;}catch(e){alert('Delete the first "renderLeads();" line in app.js (just after exportLeadsCSV), then reload.');return;}
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const toast=m=>{const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)};
document.querySelector('.sidebar-toggle')?.removeAttribute('onclick'); // it was toggling twice

/* Record forms instead of prompt boxes */
const dlg=document.createElement('dialog');dlg.className='record-form';document.body.append(dlg);
function openForm(type,id){
 const s=schemas[type],old=erpDB[type].find(r=>r.id===id)||{};
 const fields=s.fields.map(([k,label],i)=>{
  const opts=k==='status'&&type==='suppliers'?['Active','Inactive']:label.match(/\((.* \/ .*)\)/)?.[1].split(' / ');
  const v=old[k]??(k==='date'?new Date().toLocaleDateString('en-CA'):'');
  const name=label.replace(/ \(.* \/ .*\)/,'');
  const num=['qty','reorder','cost','budget','amount'].includes(k);
  const input=opts?`<select name="${k}">${[...new Set([v,...opts].filter(Boolean))].map(o=>`<option ${o===v?'selected':''}>${safeText(o)}</option>`).join('')}</select>`
  :`<input name="${k}" value="${safeText(v)}" type="${num?'number':['date','start','due'].includes(k)?'date':k==='email'?'email':'text'}" ${num?'min="0" step="any"':''} ${i===0||k==='name'?'required':''}>`;
  return `<label>${name}${input}</label>`}).join('');
 dlg.innerHTML=`<form><h2>${id?'Edit':'New'} ${s.label}</h2><div class="form-grid">${fields}</div><menu><button type="button" class="secondary-action">Cancel</button><button type="submit" class="primary-action">Save ${s.label}</button></menu></form>`;
 dlg.querySelector('.secondary-action').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();
  const rec={...old,id:id||type.slice(0,3).toUpperCase()+'-'+String(Date.now()).slice(-6)};
  new FormData(e.target).forEach((v,k)=>rec[k]=['qty','reorder','cost','budget','amount'].includes(k)?Number(v)||0:v.trim());
  delete rec.demo;
  if(id)erpDB[type]=erpDB[type].map(r=>r.id===id?rec:r);else erpDB[type].unshift(rec);
  saveDB();dlg.close();renderTable(type);renderDashboard();fillClients();toast('Saved')};
 dlg.showModal();
}
window.addRecord=type=>openForm(type);
window.editRecord=openForm;

/* Saved quotations and invoices (included in your JSON backup) */
const sheet=document.querySelector('.sheet');
const controls=()=>all('.sheet input,.sheet textarea,.sheet select').filter(e=>!e.closest('#items'));
const snapshot=()=>({invoice,fields:controls().map(e=>e.type==='checkbox'?e.checked:e.value),rows:all('#items tr').map(r=>[...r.querySelectorAll('input')].map(i=>i.value))});
function setMode(inv){invoice=inv;
 const t=inv?['INVOICE','INVOICE NUMBER','Invoice date','Payment due date','INVOICE · PAYMENT DUE','Total due','Invoice notes','Converted to invoice']:['QUOTATION','QUOTATION NUMBER','Quotation date','Valid until','QUOTATION · AWAITING APPROVAL','Total quoted','Terms and conditions','Convert to invoice'];
 ['quoteDocTitle','numberLabel','dateLabel','expiryLabel','status','totalLabel','termsTitle','convertBtn'].forEach((id,i)=>$(id).textContent=t[i]);
 $('convertBtn').disabled=inv}
function load(d){setMode(d.invoice);$('items').innerHTML='';
 d.rows.forEach(v=>{addRow();$('items').lastElementChild.querySelectorAll('input').forEach((i,n)=>i.value=v[n]??'')});
 controls().forEach((e,i)=>{if(e.type==='checkbox')e.checked=d.fields[i];else e.value=d.fields[i]??''});calculate()}
const panel=document.createElement('div');panel.className='saved-docs erp-panel';
document.querySelector('.quote-area').before(panel);
function listDocs(){const docs=erpDB.docs||[];
 panel.innerHTML='<h2>Saved quotations and invoices</h2>'+(docs.length?docs.map((d,i)=>`<div class="doc-row"><span><b>${safeText(d.no)}</b> ${safeText(d.client||'No client name')}</span><span>${safeText(d.total)}</span><span>${d.data.invoice?`<button data-a="paid" data-i="${i}">${d.paid?'Paid ✓':'Mark paid'}</button>`:''}<button data-a="open" data-i="${i}">Open</button><button data-a="del" data-i="${i}">Delete</button></span></div>`).join(''):'<p>Nothing saved yet. Fill in a quotation, then choose Save document.</p>')}
panel.onclick=e=>{const {a,i}=e.target.dataset;if(!a)return;const d=erpDB.docs[i];
 if(a==='open'){if(confirm('Replace what is on screen with '+d.no+'?')){load(d.data);draft()}return}
 if(a==='del'){if(!confirm('Delete '+d.no+'?'))return;erpDB.docs.splice(i,1)}else d.paid=!d.paid;
 saveDB();listDocs()};
const save=document.createElement('button');save.type='button';save.textContent='Save document';
save.onclick=()=>{const no=$('docNo').value.trim();if(!no)return toast('Enter a document number first');
 erpDB.docs=erpDB.docs||[];const i=erpDB.docs.findIndex(d=>d.no===no),client=sheet.querySelector('.client-name').value;
 if(i>=0&&erpDB.docs[i].client!==client&&!confirm(no+' belongs to another client. Overwrite it?'))return;
 const d={no,client,total:$('total').textContent,paid:erpDB.docs[i]?.paid,data:snapshot()};
 if(i>=0)erpDB.docs[i]=d;else erpDB.docs.unshift(d);
 saveDB();listDocs();toast(no+' saved')};
document.querySelector('.quote-toolbar').prepend(save);

const fixText=()=>$('terms').value=$('terms').value.replace(/\\n/g,'\n').replace('Clyntec Enterprises','Clyntec Holdings Ltd');
const baseNew=window.newQuote,baseConvert=window.convertToInvoice;
window.newQuote=()=>{const row=$('items').firstElementChild,keep=all('#catalogueView textarea').map(e=>[e,e.value]);
 baseNew();keep.forEach(([e,v])=>e.value=v); // the old reset also wiped catalogue text
 if($('items').firstElementChild===row)return;
 const n=Math.max(0,...(erpDB.docs||[]).map(d=>+d.no.match(/\d+$/)?.[0]||0))+1;
 $('docNo').value='CLY-QTN-'+String(n).padStart(3,'0');fixText();draft()};
window.convertToInvoice=()=>{baseConvert();fixText();draft()};

/* Client suggestions from the customer register */
const dl=document.createElement('datalist');dl.id='clientList';document.body.append(dl);
function fillClients(){dl.innerHTML=erpDB.customers.map(c=>`<option value="${safeText(c.name)}">`).join('')}
const client=sheet.querySelector('.client-name');client.setAttribute('list','clientList');
client.onchange=()=>{const c=erpDB.customers.find(x=>x.name===client.value);if(!c)return;
 const f=all('.client input');f[1].value=c.contact;f[2].value=c.location;f[3].value=[c.phone,c.email].filter(Boolean).join(' / ')};

/* Autosave work in progress */
const QK='clyntec_quote_draft',CK='clyntec_catalogue_draft';
const ids=['catTitleInput','subtitle','edition','website','email','phone','location','about','ctaTitle','ctaText'];
function draft(){store(QK,snapshot())}
let timer;const catDraft=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!store(CK,{fields:ids.map(i=>$(i).value),products,logo:$('catCoverLogo').src}))toast('Photos too large to autosave. Use Save draft.')},800)};
['input','change','click'].forEach(ev=>{$('quotationView').addEventListener(ev,()=>setTimeout(draft));$('catalogueView').addEventListener(ev,catDraft)});
const c=read(CK);if(c){ids.forEach((id,i)=>$(id).value=c.fields[i]);products=c.products;$('catCoverLogo').src=$('catalogueSmallLogo').src=c.logo;renderEditors();renderCatalogue()}
const q=read(QK);if(q)load(q);

/* Clean PDF export, including Ctrl+P */
addEventListener('beforeprint',()=>{const v=document.querySelector('.tool-view.active')?.id;
 if(v==='quotationView')document.body.classList.add('print-quote');
 if(v==='catalogueView')document.body.classList.add('print-catalogue');
 all('.sheet textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+8+'px'})});

const baseRestore=window.restoreAllData;
window.restoreAllData=e=>{baseRestore(e);setTimeout(()=>{listDocs();fillClients()},500)};
listDocs();fillClients();showView('dashboardView');
})();

/* ERP-OPS. Collections for Firebase later: erpDB.service (jobs), worksheets, spares, leave */
(function(){
const $=s=>document.querySelector(s),E=safeText;
const json=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const users=()=>json('clyntec_erp_users_v1',[]);
const me=()=>users().find(u=>u.name===sessionStorage.getItem('clyntec_erp_session'))||{};
const is=(...r)=>r.includes(me().role);
const col=n=>erpDB[n]=erpDB[n]||[];
const today=()=>new Date().toLocaleDateString('en-CA');
const put=(n,r)=>{const list=col(n),i=list.findIndex(x=>x.id===r.id),old=list[i];r.updatedAt=new Date().toISOString();r.updatedBy=me().name;
 if(i<0){r.id=n.slice(0,3).toUpperCase()+'-'+Date.now().toString().slice(-7);r.createdAt=r.updatedAt;r.createdBy=me().name;list.unshift(r)}else list[i]=r;announce(n,r,old);saveDB()};
const boss=['Admin','Manager'],office=[...boss,'Coordinator'];
const send=(to,text,view)=>{const list=col('notes');list.unshift({id:'N'+Date.now()+Math.random().toString(36).slice(2,6),to,text,view,by:me().name,at:new Date().toISOString(),read:[]});list.length=Math.min(list.length,200)};
function announce(n,r,old){
 if(n==='worksheets'&&!old)send(office,`Worksheet submitted by ${r.technician} for ${r.customer}`,'worksheetView');
 if(n==='service'){if(r.technician&&r.technician!==old?.technician)send([r.technician],`New job assigned: ${r.customer} (${r.priority} priority)`,'serviceView');
  else if(old&&old.status!==r.status)send([...office,r.technician],`Job for ${r.customer} is now ${r.status}`,'serviceView')}
 if(n==='spares')old?send([r.createdBy,...(r.status==='Approved'?['Stores']:[])],`Spare ${r.item}: ${r.status}`,'spareView'):send(boss,`Spare request: ${r.item} × ${r.qty} from ${me().name}`,'spareView');
 if(n==='leave')old?send([r.createdBy],`Your leave request was ${r.status.toLowerCase()}`,'leaveView'):send(boss,`Leave request from ${me().name}`,'leaveView')}
const mine=()=>col('notes').filter(x=>x.by!==me().name&&!x.gone?.includes(me().name)&&(x.to.includes(me().name)||x.to.includes(me().role)));
const unread=()=>mine().filter(x=>!x.read.includes(me().name));
const bell=document.createElement('button');bell.type='button';bell.className='topbar-btn bell';$('.topbar-right').prepend(bell);
const tray=document.createElement('dialog');tray.className='record-form';document.body.append(tray);
const seen=new Set();
function pop(text){let h=$('.pops');if(!h){h=document.createElement('div');h.className='pops';h.setAttribute('role','status');document.body.append(h)}
 const d=document.createElement('div');d.textContent=text;h.append(d);setTimeout(()=>d.remove(),7000);
 try{if(window.Notification?.permission==='granted'&&document.hidden)new Notification('Clyntec ERP',{body:text})}catch(e){}}
function ring(){if(!me().name)return;const u=unread(),fresh=u.filter(x=>!seen.has(x.id));
 fresh.slice(0,3).forEach(x=>pop(x.text));fresh.forEach(x=>seen.add(x.id));
 bell.innerHTML='🔔'+(u.length?`<i>${u.length}</i>`:'');bell.setAttribute('aria-label',u.length+' unread notifications')}
bell.onclick=()=>{const list=mine().slice(0,30);
 tray.innerHTML='<h2>Notifications</h2>'+(list.map(x=>`<button type="button" class="note ${x.read.includes(me().name)?'':'new'}" data-v="${x.view}">${E(x.text)}<small>${new Date(x.at).toLocaleString('en-KE')}</small></button>`).join('')||'<p>You’re all caught up.</p>')+'<menu>'+(window.Notification?.permission==='default'?'<button type="button" class="secondary-action" data-x="allow">Turn on desktop alerts</button>':'')+'<button type="button" class="primary-action" data-x="close">Close</button></menu>';
 unread().forEach(x=>x.read.push(me().name));saveDB();ring();tray.showModal()};
tray.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x==='allow'){Notification.requestPermission();b.remove();return}tray.close();if(b.dataset.v)showView(b.dataset.v)};
addEventListener('storage',e=>{if(e.key===DB_KEY&&e.newValue){Object.assign(erpDB,JSON.parse(e.newValue));ring();const v=$('.tool-view.active')?.id;if(v)showView(v)}});
setInterval(ring,2000);
const JOB=['Open','Assigned','In progress','Waiting for spares','Completed','Closed'];
const techs=()=>users().filter(u=>u.role==='Technician').map(u=>u.name);
const myJobs=()=>col('service').filter(j=>!is('Technician')||j.technician===me().name);
const btn=(a,id,text)=>`<button type="button" data-a="${a}" data-id="${E(id)}">${text}</button>`;
const opts=(a,v)=>a.map(o=>`<option ${o===v?'selected':''}>${E(o)}</option>`).join('');

const dlg=document.createElement('dialog');dlg.className='record-form';document.body.append(dlg);
function form(title,fields,v,done,signed){
 if(dlg.open)dlg.close();dlg.innerHTML=`<form><h2>${title}</h2><div class="form-grid">${fields.map(([k,label,type,o,opt])=>{const val=v[k]??'',req=opt?'':'required';
  return `<label>${label}${type==='select'?`<select name="${k}" ${req}>${opts(o,val)}</select>`:type==='area'?`<textarea name="${k}" rows="3" ${req}>${E(val)}</textarea>`:`<input name="${k}" type="${type||'text'}" value="${E(val)}" ${req} ${type==='number'?'min="0"':''}>`}</label>`}).join('')}</div>
 ${signed?'<p><b>Customer signature</b> (sign inside the box)</p><canvas class="pad" width="600" height="200"></canvas><button type="button" class="secondary-action clear">Clear signature</button>':''}
 <menu><button type="button" class="secondary-action cancel">Cancel</button><button class="primary-action">${signed?'Submit worksheet':'Save'}</button></menu></form>`;
 let drawn=false;const c=dlg.querySelector('canvas');
 if(c){const x=c.getContext('2d');x.lineWidth=3;x.lineCap='round';let down=false;
  const at=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*200/r.height]};
  c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...at(e))};
  c.onpointermove=e=>{if(down){x.lineTo(...at(e));x.stroke();drawn=true}};c.onpointerup=c.onpointercancel=()=>down=false;
  dlg.querySelector('.clear').onclick=()=>{x.clearRect(0,0,600,200);drawn=false}}
 dlg.querySelector('.cancel').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();if(c&&!drawn)return alert('The customer needs to sign first.');
  const d=Object.fromEntries(new FormData(e.target));if(c)d.signature=c.toDataURL();if(done(d)!==false){dlg.close();render();pop(signed?'Worksheet submitted. The office has been notified.':'Saved');ring()}};
 dlg.showModal();
}
const jobForm=j=>j.id&&['Completed','Closed'].includes(j.status)&&!is('Admin')?tell('This job is completed and locked. Only an administrator can reopen it.'):form(j.id?'Edit job':'Log a job',[['customer','Customer'],['phone','Phone','tel'],['location','Location'],['equipment','Equipment / issue','area'],['type','Job type','select',['Repair','Maintenance','Installation','Support']],['priority','Priority','select',['Normal','High','Low']],['technician','Assign to technician','select',['',...techs()],true],['date','Date','date']],{date:today(),...j},d=>{
 const status=!d.technician?'Open':(!j.status||j.status==='Open'?'Assigned':j.status);put('service',{...j,...d,status})});
const PARTS=['Control / Power Section','Scanner / ADF Section','Imaging Section','Transfer Section','Fixing Section','Feed / Exit Section','Registration / Drive Section','Reset PM Cycle / Jam / Error Codes','Firmware Version'];
const clock=()=>new Date().toTimeString().slice(0,5);
const sheetForm=jobId=>{const jobs=myJobs().filter(j=>!['Completed','Closed'].includes(j.status));
 const names=jobs.map(j=>j.id+' | '+j.customer);
 if(!jobs.length)return alert('You have no open jobs to report on.');
 const j=jobs.find(x=>x.id===jobId)||jobs[0],last=col('worksheets').find(w=>w.customer===j.customer)||{};
 const issued=col('spares').filter(s=>s.status==='Issued'&&String(s.job).startsWith(j.id+' |')).map(s=>s.item+' × '+s.qty).join(', ');
 const f=(k,l,t,o)=>[k,l,t||'text',o,true],was=k=>last[k]?` (last visit: ${E(last[k])})`:'';
 const quick=[['job','Job','select',names],f('model','Machine model'),f('serial','Serial number'),f('mono','Mono reading'+was('mono'),'number'),f('color','Color reading'+was('color'),'number'),
  ...PARTS.slice(0,8).map((p,i)=>f('ins'+i,p,'select',['','I','C','I, C','C, L','R','M','RT'])),f('parts','Parts / consumables replaced','area'),
  ['remarks','What you did and recommend','area'],['fixed','Fixed / Pending','select',['Fixed','Pending','Pending - spares']],['signer','Customer name (signing)']];
 const more=[f('branch','Service branch'),f('callDate','Call date','date'),f('address','Address & location'),f('contact','Contact person'),f('phone','Contact number / email'),f('callType','Call type'),f('timeIn','Time in','time'),f('timeOut','Time out (blank = time of submitting)','time'),f('total','Total reading (blank = mono + color)','number'),f('tonerInv','Toner invoice no'),f('contract','Contract status'),f('ins8','Firmware version'),...['K','C','M','Y'].map(c=>f('toner'+c,'Toner '+c+' (%)','number')),f('custRemarks','Customer remarks','area')];
 form('Service worksheet',[...quick,...more],{job:j.id+' | '+j.customer,model:last.model||j.equipment,serial:last.serial,branch:last.branch,contract:last.contract,ins8:last.ins8,address:j.location||last.address,contact:last.contact,phone:j.phone||last.phone,callType:j.type,callDate:j.date,timeIn:j.startedAt||clock(),parts:issued,signer:last.contact},d=>{
  const job=col('service').find(x=>x.id===d.job.split(' | ')[0]);if(!job)return false;
  d.timeOut=d.timeOut||clock();if(!d.total&&(d.mono||d.color))d.total=(+d.mono||0)+(+d.color||0);
  put('worksheets',{...d,jobId:job.id,customer:job.customer,technician:me().name,date:today()});put('service',{...job,status:{Fixed:'Completed',Pending:'In progress'}[d.fixed]||'Waiting for spares'})},true);
 const box=document.createElement('details');box.innerHTML='<summary>Filled automatically (open to check or change)</summary><div class="form-grid"></div>';
 more.forEach(x=>box.lastChild.append(dlg.querySelector(`[name=${x[0]}]`).parentElement));
 dlg.querySelector('.form-grid').after(box);
 dlg.querySelector('[name=job]').onchange=e=>sheetForm(e.target.value.split(' | ')[0])};
const spareForm=()=>form('Request a spare part',[['item','Part name (as in stock list)','select',[...col('items').map(i=>i.name),'Other (describe below)']],['qty','Quantity','number'],['job','Job','select',['',...myJobs().filter(j=>j.status!=='Closed').map(j=>j.id+' | '+j.customer)],true],['note','Notes','area',null,true]],{qty:1},d=>{if(!(d.qty>0))return false;put('spares',{...d,status:'Requested'})});
const leaveForm=()=>form('Request leave',[['kind','Leave type','select',['Annual','Sick','Compassionate','Other']],['from','From','date'],['to','To','date'],['note','Handover notes','area',null,true]],{},d=>{if(d.to<d.from){alert('The end date is before the start date.');return false}{const days=workdays(d.from,d.to);if(d.kind==='Annual'&&days>balance(me().name)){alert('Only '+balance(me().name)+' annual leave days are left.');return false}put('leave',{...d,days,status:'Requested'})}});

function viewSheet(w={}){$('#printSheet')?.remove();const p=document.createElement('div');p.id='printSheet';
 const v=x=>E(x??''),grid=a=>`<table class="ws-grid"><tr>${a.map(x=>`<th>${x[0]}</th>`).join('')}</tr><tr>${a.map(x=>`<td>${v(x[1])}</td>`).join('')}</tr></table>`;
 const line=(l,x)=>`<span>${l}: <u>${v(x)}</u></span>`,wide=(l,x,c='')=>`<tr class="${c}"><th>${l}</th><td>${x}</td></tr>`;
 const sig=w.signature?.startsWith('data:image/png')?`<img class="ws-sig" src="${E(w.signature)}" alt="Customer signature">`:'';
 p.innerHTML=`<div class="ws"><header><img src="ws-logo.png" alt="Clyntec Smart Solutions"><div><h2>SERVICE WORKSHEET</h2><p>Clyntec Smart Solutions | www.clyntec.co.ke</p></div></header>
 <img class="ws-strip" src="ws-brands.png" alt="Kyocera, Ricoh, Epson, HP">
 <div class="ws-top">${line('Engineer Name',w.technician)}${line('Service Branch',w.branch)}${line('Call Date',w.callDate||w.date)}</div>
 <table class="ws-wide">${wide('Customer Name',v(w.customer))}${wide('Address &amp; Physical Location',v(w.address))}</table>
 ${grid([['Machine Model',w.model||w.equipment],['Machine Serial Number',w.serial],['Contact Person',w.contact],['Contact Number / Email',w.phone],['Ticket Number',w.jobId]])}
 ${grid([['Mono – Reading',w.mono],['Color – Reading',w.color],['Total – Reading',w.total||w.meter],['Toner Invoice No',w.tonerInv],['Contract Status',w.contract]])}
 ${grid([['Job No',w.id],['Call Type / Nature of Call',w.callType||w.fault],['Time In',w.timeIn],['Time Out',w.timeOut],['Fixed / Pending',w.fixed||w.outcome]])}
 <table class="ws-parts"><tr><th></th><th></th><th>Parts Inspected / Serviced</th><th>Parts / consumables replaced</th></tr>${PARTS.map((n,i)=>`<tr><td>${i+1}</td><th>${n}</th><td>${v(w['ins'+i])}</td>${w.rep0===undefined&&w.parts?(i?'':`<td rowspan="9">${v(w.parts)}</td>`):`<td>${v(w['rep'+i])}</td>`}</tr>`).join('')}
 <tr><td>10</td><th>Toner Status</th><td colspan="2">${['K','C','M','Y'].map(c=>`<span class="ws-toner"><b>${c} (%)</b> ${v(w['toner'+c])}</span>`).join('')}</td></tr></table>
 <table class="ws-wide">${wide('Engineer Remarks &amp; Recommendation',v(w.remarks||w.work),'tall')}${wide('Customer Remarks',v(w.custRemarks))}${wide('Customer Name / Sign / Stamp with Date',`${sig} ${v(w.signer)} ${w.signature?v(w.date):''}`,'tall')}</table>
 <footer><b>Key: C - Cleaned; R - Replaced; I - Inspected; M - Modified; L - Lubricated; RT - Reset</b><br>www.clyntec.co.ke<br>Email: info@clyntec.co.ke | support@clyntec.co.ke</footer>
 <img class="ws-strip" src="ws-partners.png" alt="Fanvil, Yealink">
 <menu><button type="button" class="primary-action">Print / save PDF</button><button type="button" class="secondary-action">Close</button></menu></div>`;
 document.body.append(p);const [print,close]=p.querySelectorAll('button');close.onclick=()=>p.remove();
 print.onclick=()=>{document.body.classList.add('print-sheet');window.print();document.body.classList.remove('print-sheet')}}

const section=(id,after,icon,title)=>{let s=$('#'+id);if(!s){s=document.createElement('section');s.id=id;s.className='tool-view erp-view';$('.erp-main').append(s);
  $(`.side-link[data-view=${after}]`).insertAdjacentHTML('afterend',`<button type="button" class="side-link" data-view="${id}"><span>${icon}</span> ${title}</button>`);viewTitles[id]=title}return s};
viewTitles.serviceView='Jobs';$('.side-link[data-view=serviceView]').innerHTML='<span>⚙</span> Jobs';
section('worksheetView','serviceView','✎','Worksheets');section('spareView','worksheetView','◈','Spare requests');section('leaveView','spareView','◷','Leave');section('managerView','dashboardView','★','Manager');
const page=(id,title,add,rows)=>{$('#'+id).innerHTML=`<div class="module-toolbar"><h2>${title}</h2>${add}</div><div class="erp-panel">${rows.join('')||'<p>Nothing here yet.</p>'}</div>`};
const row=(main,sub,actions='')=>`<div class="doc-row"><span><b>${main}</b><br><small>${sub}</small></span><span>${actions}</span></div>`;
function render(){const boss=is('Admin','Manager');
 page('serviceView','Jobs',is('Admin','Manager','Coordinator')?btn('job','','＋ Log job'):'',myJobs().map(j=>row(`${E(j.id)} · ${E(j.customer)}`,`${E(j.equipment)}<br>${E([j.location,j.phone,j.priority,j.date].filter(Boolean).join(' · '))}<br>Technician: ${E(j.technician||'Unassigned')}`,
  `<select data-status="${E(j.id)}" aria-label="Status">${opts(is('Technician')?JOB.slice(1,4):JOB,j.status)}</select>`+(is('Technician')?btn('sheet',j.id,'Fill worksheet'):btn('edit',j.id,'Assign / edit'))+(is('Admin')?btn('del',j.id,'Delete'):''))));
 page('worksheetView','Worksheets',btn('blank','','Blank worksheet')+(is('Technician','Admin')?btn('sheet','','＋ New worksheet'):''),col('worksheets').filter(w=>!is('Technician')||w.technician===me().name).map(w=>row(`${E(w.id)} · ${E(w.customer)}`,`${E(w.date)} · ${E(w.technician)} · signed by ${E(w.signer)}`,btn('view',w.id,'View'))));
 page('spareView','Spare requests',is('Technician','Admin','Manager')?btn('spare','','＋ Request spare'):'',col('spares').filter(s=>!is('Technician')||s.createdBy===me().name).map(s=>row(`${E(s.item)} × ${E(s.qty)}`,`${E(s.createdBy)} · ${E(s.job||'No job')} · ${E(s.note)}<br>${E(s.status)}`,
  (s.status==='Requested'&&boss?btn('sOk',s.id,'Approve')+btn('sNo',s.id,'Reject'):'')+(s.status==='Approved'&&is('Admin','Stores')?btn('issue',s.id,'Issue from stock'):''))));
 page('leaveView','Leave requests',btn('leave','','＋ Request leave'),col('leave').filter(l=>boss||l.createdBy===me().name).map(l=>row(`${E(l.createdBy)} · ${E(l.kind)}`,`${E(l.from)} to ${E(l.to)} (${l.days??workdays(l.from,l.to)} working days) · ${E(l.status)}`,l.status==='Requested'&&boss&&(l.createdBy!==me().name||is('Admin'))?btn('lOk',l.id,'Approve')+btn('lNo',l.id,'Reject'):'')));
 const jobs=col('service'),open=jobs.filter(j=>!['Completed','Closed'].includes(j.status)),month=today().slice(0,7);
 const cards={'Open jobs':open.length,'Unassigned':open.filter(j=>!j.technician).length,'Worksheets this month':col('worksheets').filter(w=>w.date.startsWith(month)).length,'Spares to approve':col('spares').filter(s=>s.status==='Requested').length,'Leave to approve':col('leave').filter(l=>l.status==='Requested').length,'Low stock items':col('items').filter(i=>+i.qty<=+i.reorder).length,'Expenses this month':fmtKES(col('expenses').filter(x=>String(x.date).startsWith(month)).reduce((a,x)=>a+(+x.amount||0),0))};
 $('#managerView').innerHTML=`<div class="metric-grid">${Object.entries(cards).map(([k,v])=>`<article class="metric-card"><span>${k}</span><strong>${v}</strong></article>`).join('')}</div><div class="erp-panel"><h2>Technician workload</h2>${techs().map(t=>row(E(t),`${open.filter(j=>j.technician===t).length} open · ${jobs.filter(j=>j.technician===t&&['Completed','Closed'].includes(j.status)).length} completed`)).join('')||'<p>Add technician accounts under Users.</p>'}</div>`}

$('.erp-main').addEventListener('click',e=>{const {a,id}=e.target.dataset;if(!a)return;const find=n=>col(n).find(x=>x.id===id);
 if(a==='job')jobForm({});if(a==='edit')jobForm(find('service'));if(a==='sheet')sheetForm(id);if(a==='spare')spareForm();if(a==='leave')leaveForm();if(a==='blank')viewSheet();if(a==='view')viewSheet(find('worksheets'));
 if(a==='del'){deleteRecord('service',id);render()}
 if(a==='sOk'||a==='sNo'){put('spares',{...find('spares'),status:a==='sOk'?'Approved':'Rejected'});render()}
 if(a==='lOk'||a==='lNo'){put('leave',{...find('leave'),status:a==='lOk'?'Approved':'Rejected'});render()}
 if(a==='issue'){const s=find('spares'),item=col('items').find(i=>i.name===s.item);if(!item||+item.qty<+s.qty)return alert('Not enough stock. Add it under Items & Inventory first.');item.qty-=+s.qty;put('spares',{...s,status:'Issued'});renderTable('items');render()}});
$('.erp-main').addEventListener('change',async e=>{const id=e.target.dataset.status;if(!id)return;const jb=col('service').find(x=>x.id===id),to=e.target.value,redo=()=>__app.refresh();
 if(['Completed','Closed'].includes(jb.status)&&!is('Admin')){tell('This job is completed and locked. Only an administrator can reopen it.');return redo()}
 if(!await ask(`Change job ${jb.id} (${jb.customer}) from "${jb.status}" to "${to}"?`,{ok:'Change status'}))return redo();
 put('service',{...jb,status:to,startedAt:to==='In progress'?new Date().toTimeString().slice(0,5):jb.startedAt});redo()});
/* HR: employees, advances, records, attendance, payroll (Kenya 2026 rates, check yearly) */
const RATES={nssf:.06,nssfCap:108000,shif:.0275,shifMin:300,ahl:.015,relief:2400,nita:50,bands:[[24000,.1],[8333,.25],[467667,.3],[300000,.325],[Infinity,.35]]};
const r2=n=>Math.round(n*100)/100;
function calc(g){const r=RATES,nssf=r2(Math.min(g,r.nssfCap)*r.nssf),shif=g>0?r2(Math.max(r.shifMin,g*r.shif)):0,ahl=r2(g*r.ahl);let t=g-nssf-shif-ahl,tax=0;
 for(const [w,p] of r.bands){const x=Math.min(t,w);if(x<=0)break;tax+=x*p;t-=x}return{nssf,shif,ahl,paye:r2(Math.max(0,tax-r.relief))}}
function workdays(a,b){let n=0;for(let d=new Date(a+'T00:00');d<=new Date(b+'T00:00');d.setDate(d.getDate()+1))if(d.getDay()%6)n++;return n}
const emp=u=>col('employees').find(e=>e.username===u);
function balance(u){const e=emp(u),y=today().slice(0,4);return (+e?.leaveDays||21)-col('leave').filter(l=>l.createdBy===u&&l.kind==='Annual'&&l.status==='Approved'&&l.from.startsWith(y)).reduce((a,l)=>a+(l.days??workdays(l.from,l.to)),0)}
const hrStaff=()=>is('Admin','HR'),payStaff=()=>is('Admin','HR','Accounts');
function mkLine(e,old={}){const bonus=+old.bonus||0,other=+old.other||0,gross=(+e.basic||0)+(+e.allow||0)+bonus,c=calc(gross);
 const adv=old.adv??col('advances').filter(a=>a.employee===e.name&&a.balance>0).reduce((t,a)=>t+Math.min(a.instalment,a.balance),0);
 return{emp:e.name,empNo:e.empNo,username:e.username,basic:+e.basic||0,allow:+e.allow||0,bonus,gross,...c,adv:adv||0,other,note:old.note||'',net:r2(gross-c.nssf-c.shif-c.ahl-c.paye-(adv||0)-other),erNssf:c.nssf,erAhl:c.ahl,nita:RATES.nita}}
const sum=(run,k)=>r2(run.lines.reduce((a,l)=>a+l[k],0));
const pdlg=document.createElement('dialog');pdlg.className='record-form wide';document.body.append(pdlg);
let tab='Employees';
const tabs=()=>['Employees','Advances','Records','Attendance'].map(t=>`<button type="button" data-h="tab" data-id="${t}" class="${t===tab?'on':''}">${t}</button>`).join('');
function hrRender(){
 const me_=me(),emps=col('employees'),h=(b,id,t)=>`<button type="button" data-h="${b}" data-id="${E(id)}">${t}</button>`;
 let body='',add='';
 if(tab==='Employees'){add=hrStaff()?h('emp','','＋ Add employee'):'';body=emps.map(e=>row(`${E(e.name)} · ${E(e.title||'')}`,`${E([e.empNo,e.dept,e.kind,e.phone].filter(Boolean).join(' · '))}${hrStaff()?`<br>Basic ${fmtKES(e.basic)} · Leave balance ${balance(e.username)} days`:''}`,hrStaff()?h('emp',e.id,'Edit'):'')).join('')}
 if(tab==='Advances'){add=hrStaff()?h('adv','','＋ Staff advance'):'';body=col('advances').map(a=>row(`${E(a.employee)} · ${fmtKES(a.amount)}`,`Instalment ${fmtKES(a.instalment)} · Balance ${fmtKES(a.balance)}`)).join('')}
 if(tab==='Records'){add=is('Admin','HR','Manager')?h('rec','','＋ Add record'):'';body=col('hrnotes').map(n=>row(`${E(n.employee)} · ${E(n.type)}`,`${E(n.date)} · ${E(n.details)}${n.follow?' · follow up '+E(n.follow):''}`)).join('')}
 if(tab==='Attendance')body=col('attendance').slice(0,60).map(a=>row(E(a.user),`${E(a.date)} · in ${E(a.in||'-')} · out ${E(a.out||'-')}`)).join('');
 $('#hrView').innerHTML=`<div class="module-toolbar"><h2>HR</h2>${add}</div><div class="tabs">${tabs()}</div><div class="erp-panel">${body||'<p>Nothing here yet.</p>'}</div>`;
 const runs=col('payroll'),m=today().slice(0,7);
 $('#payrollView').innerHTML=`<div class="module-toolbar"><div><h2>Payroll</h2><p>PAYE, NSSF, SHIF and Housing Levy are calculated from the rates below.</p></div>${payStaff()?`<span><input type="month" id="payMonth" value="${m}">${h('prep','','Prepare payroll')}</span>`:''}</div><div class="erp-panel">${runs.map(r=>row(`${E(r.month)} · ${E(r.status)}`,`${r.lines.length} staff · Gross ${fmtKES(sum(r,'gross'))} · Net ${fmtKES(sum(r,'net'))}`,h('run',r.id,'Open')+h('csv',r.id,'Export CSV'))).join('')||'<p>No payroll runs yet.</p>'}</div><p class="data-note">Rates used: NSSF 6% up to KES ${RATES.nssfCap.toLocaleString()}, SHIF 2.75% (min KES 300), Housing Levy 1.5%, PAYE 10–35% after those deductions, relief KES 2,400. Confirm against KRA, NSSF and SHA notices every year before paying.</p>`;
 const mine=col('payslips').filter(p=>p.username===me_.name).map(p=>[{id:p.id,month:p.month},p.line]),t=col('attendance').find(a=>a.user===me_.name&&a.date===today());
 $('#mypayView').innerHTML=`<div class="module-toolbar"><div><h2>My HR</h2><p>Annual leave left: <b>${balance(me_.name)} days</b></p></div><span>${h('clock','',!t?'Clock in':t.out?'Clocked out '+E(t.out):'Clock out')}</span></div><div class="erp-panel"><h2>My payslips</h2>${mine.map(([r,l])=>row(E(r.month),'Net '+fmtKES(l.net),h('slip',r.id,'View'))).join('')||'<p>No payslips yet.</p>'}</div>`;
 const ll=$('#leaveView .erp-panel');if(ll&&is('Admin','HR','Manager'))ll.insertAdjacentHTML('beforebegin',`<div class="erp-panel"><h2>Leave balances</h2>${emps.filter(e=>e.status!=='Exited').map(e=>row(E(e.name),`${balance(e.username)} of ${+e.leaveDays||21} annual days left`)).join('')||'<p>Add employees in HR.</p>'}</div>`)}
function viewSlip(r,l){$('#printSheet')?.remove();const p=document.createElement('div');p.id='printSheet';const f=(a,b)=>`<tr><th>${a}</th><td>${fmtKES(b)}</td></tr>`;
 p.innerHTML=`<div class="ws"><header><img src="ws-logo.png" alt="Clyntec"><div><h2>PAYSLIP</h2><p>${E(r.month)}</p></div></header><p><b>${E(l.emp)}</b> · ${E(l.empNo||'')}</p><table><tr><th colspan="2">Earnings</th></tr>${f('Basic salary',l.basic)}${f('Allowances',l.allow)}${f('Bonus / overtime',l.bonus)}${f('Gross pay',l.gross)}<tr><th colspan="2">Deductions</th></tr>${f('PAYE',l.paye)}${f('NSSF',l.nssf)}${f('SHIF',l.shif)}${f('Housing Levy',l.ahl)}${f('Staff advance',l.adv)}${f('Other deductions',l.other)}${f('NET PAY',l.net)}</table><p>${E(l.note)}</p><menu><button type="button" class="primary-action">Print / save PDF</button><button type="button" class="secondary-action">Close</button></menu></div>`;
 document.body.append(p);const [pr,cl]=p.querySelectorAll('button');cl.onclick=()=>p.remove();pr.onclick=()=>{document.body.classList.add('print-sheet');window.print();document.body.classList.remove('print-sheet')}}
function openRun(id){const r=col('payroll').find(x=>x.id===id),b=(a,i,t)=>`<button type="button" data-h="${a}" data-id="${E(id)}" data-i="${i}">${t}</button>`;
 pdlg.innerHTML=`<h2>${E(r.month)} · ${E(r.status)}</h2>${r.lines.map((l,i)=>row(`${E(l.emp)} · net ${fmtKES(l.net)}`,`Gross ${fmtKES(l.gross)} · PAYE ${fmtKES(l.paye)} · NSSF ${fmtKES(l.nssf)} · SHIF ${fmtKES(l.shif)} · AHL ${fmtKES(l.ahl)} · Advance ${fmtKES(l.adv)}`,(r.status==='Draft'?b('line',i,'Edit'):'')+b('slip2',i,'Payslip'))).join('')}<p><b>Remit: PAYE ${fmtKES(sum(r,'paye'))} · NSSF ${fmtKES(sum(r,'nssf')*2)} · SHIF ${fmtKES(sum(r,'shif'))} · Housing Levy ${fmtKES(sum(r,'ahl')*2)} · NITA ${fmtKES(r.lines.length*RATES.nita)}</b></p><menu><button type="button" class="secondary-action" data-h="x">Close</button>${r.status==='Draft'&&is('Admin')?`<button type="button" class="primary-action" data-h="appr" data-id="${E(id)}">Approve payroll</button>`:''}</menu>`;if(!pdlg.open)pdlg.showModal()}
async function hrAct(e){const b=e.target.closest('[data-h]');if(!b)return;const a=b.dataset.h,id=b.dataset.id,i=b.dataset.i,run=()=>col('payroll').find(x=>x.id===id);
 if(a==='x')return pdlg.close();if(a==='tab'){tab=id;return hrRender()}
 if(a==='emp'){const o=col('employees').find(x=>x.id===id)||{},t=(k,l,ty,op)=>[k,l,ty||'text',op,true];
  form(id?'Edit employee':'Add employee',[['name','Full name'],t('empNo','Employee no'),t('username','Login username (links payslips and leave)'),t('title','Job title'),t('dept','Department','select',['Admin','Sales','Technical','Stores','Accounts','Management']),t('kind','Contract','select',['Permanent','Fixed term','Casual','Intern']),t('start','Start date','date'),['basic','Basic salary (KES)','number'],t('allow','Allowances (KES)','number'),t('leaveDays','Annual leave days (default 21)','number'),t('idNo','National ID'),t('kra','KRA PIN'),t('nssfNo','NSSF no'),t('sha','SHA / SHIF no'),t('phone','Phone'),t('pay','Bank / M-Pesa'),t('status','Status','select',['Active','Exited'])],{status:'Active',...o},d=>{put('employees',{...o,...d,basic:+d.basic||0,allow:+d.allow||0});hrRender()})}
 if(a==='adv')form('Staff advance',[['employee','Employee','select',col('employees').map(x=>x.name)],['amount','Amount (KES)','number'],['instalment','Monthly deduction (KES)','number']],{},d=>{if(!(+d.amount>0&&+d.instalment>0))return false;put('advances',{...d,amount:+d.amount,instalment:+d.instalment,balance:+d.amount});hrRender()});
 if(a==='rec')form('HR record',[['employee','Employee','select',col('employees').map(x=>x.name)],['type','Type','select',['Warning','Appraisal','Training','Commendation','Contract / document']],['date','Date','date'],['details','Details','area'],['follow','Follow-up date','date',null,true]],{date:today()},d=>{put('hrnotes',d);hrRender()});
 if(a==='clock'){const t=col('attendance').find(x=>x.user===me().name&&x.date===today()),n=new Date().toTimeString().slice(0,5);if(!t)put('attendance',{user:me().name,date:today(),in:n});else if(!t.out)put('attendance',{...t,out:n});hrRender()}
 if(a==='prep'){const m=$('#payMonth').value;if(!m||col('payroll').some(r=>r.month===m))return alert('Choose a month with no payroll run yet.');const staff=col('employees').filter(x=>x.status!=='Exited');if(!staff.length)return alert('Add employees first.');
  put('payroll',{month:m,status:'Draft',lines:staff.map(x=>mkLine(x))});hrRender();openRun(col('payroll')[0].id)}
 if(a==='run')openRun(id);
 if(a==='line'){const r=run(),l=r.lines[i],e=emp(l.username)||col('employees').find(x=>x.name===l.emp);pdlg.close();form('Adjust '+l.emp,[['bonus','Bonus / overtime (KES)','number',null,true],['other','Other deduction (KES)','number',null,true],['note','Note on payslip','text',null,true]],l,d=>{r.lines[i]=mkLine(e,{...l,...d});put('payroll',r);hrRender()});dlg.addEventListener('close',()=>openRun(id),{once:true})}
 if(a==='appr'){const r=run();if(!await ask('Approve '+r.month+' payroll? This locks it and reduces advance balances.',{ok:'Approve payroll'}))return;
  r.lines.forEach(l=>{let d=l.adv;col('advances').filter(x=>x.employee===l.emp&&x.balance>0).forEach(x=>{const t=Math.min(d,x.balance);x.balance=r2(x.balance-t);d-=t});if(l.username)send([l.username],'Your payslip for '+r.month+' is ready','mypayView')});
  r.lines.forEach(l=>{if(l.username)col('payslips').push({id:r.id+'-'+l.username,username:l.username,month:r.month,line:l})});
  put('payroll',{...r,status:'Approved'});hrRender();openRun(id)}
 if(a==='slip'){const p=col('payslips').find(x=>x.id===id);viewSlip({month:p.month},p.line)}
 if(a==='slip2'){const r=run();pdlg.close();viewSlip(r,r.lines[i])}
 if(a==='csv'){const r=run();csvDownload('Payroll-'+r.month,r.lines.map(l=>({Employee:l.emp,No:l.empNo,Gross:l.gross,PAYE:l.paye,NSSF:l.nssf,SHIF:l.shif,Housing_Levy:l.ahl,Advance:l.adv,Other:l.other,Net:l.net,Employer_NSSF:l.erNssf,Employer_Housing_Levy:l.erAhl})))}}
section('hrView','managerView','☺','HR');section('payrollView','hrView','฿','Payroll');section('mypayView','leaveView','☆','My HR');
document.addEventListener('click',hrAct);

/* SALES & MARKETING */
const STAGES=['New','Contacted','Needs assessment','Quotation sent','Negotiation','Won','Lost'],OPENST=STAGES.slice(0,5);
const CHAN=['Facebook','Instagram','LinkedIn','WhatsApp','Email','Event','Flyers / print','Website / SEO','Referral','Other'];
const mgr=()=>is('Admin','Manager','SalesManager'),salesUsers=()=>users().filter(u=>['Sales','SalesManager'].includes(u.role)).map(u=>u.name);
const myLeads=()=>leads.filter(l=>mgr()||l.owner===me().name||(!l.owner&&l.createdBy===me().name));
const saveLead_=l=>{l.updatedAt=new Date().toISOString();const i=leads.findIndex(x=>x.id===l.id);if(i<0)leads.unshift(l);else leads[i]=l;persistLeads()};
const nowIso=()=>new Date().toISOString(),dayAdd=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
let stab='Today',sq='',sstage='';
function won(l,old){if(l.stage==='Won'&&old!=='Won'){l.wonAt=nowIso();if(!col('customers').some(c=>c.name===l.company)){col('customers').unshift({id:'CUS-'+Date.now().toString().slice(-6),name:l.company,contact:l.contact||'',phone:l.phone||'',email:l.email||'',location:'',type:'Corporate',status:'Active'});saveDB();renderTable('customers');pop(l.company+' was added to Customers')}}}
function leadForm(l){const o=(k,lb,t,op)=>[k,lb,t||'text',op,true];
 form(l.id?'Edit lead':'Add a lead',[['company','Company / prospect'],o('contact','Contact person'),o('phone','Phone / WhatsApp','tel'),o('email','Email','email'),o('source','Lead source','select',['Walk-in','Field visit','Referral','Website','WhatsApp','LinkedIn / Social media','Existing client','Other']),o('campaign','Marketing campaign','select',['',...col('campaigns').map(c=>c.name)]),o('interest','Interested in','select',['Printing solutions','Managed print services','Printers & supplies','IT support & networking','CCTV & security','VoIP / IP phones','Software development','Other']),['stage','Stage','select',STAGES],o('amount','Estimated value (KES)','number'),o('followup','Next follow-up','date'),...(mgr()?[o('owner','Owner','select',['',...salesUsers()])]:[]),o('notes','Notes / next action','area')],{stage:'New',followup:dayAdd(2),...l},d=>{
  const rec={...l,...d,amount:+d.amount||0};if(!rec.owner)rec.owner=l.owner||(mgr()?'':me().name);
  if(!l.id){Object.assign(rec,{id:'lead-'+Date.now(),createdAt:nowIso(),createdBy:me().name,activities:[]})}
  won(rec,l.stage);saveLead_(rec);if(rec.owner&&rec.owner!==me().name&&rec.owner!==l.owner){send([rec.owner],'New lead assigned: '+rec.company,'leadsView')}saveDB();hrRender();salesRender()})}
function logForm(l){form('Log activity: '+l.company,[['type','Activity','select',['Call','Visit','WhatsApp','Email','Meeting','Quotation sent']],['note','What happened','area'],['followup','Next follow-up','date',null,true],['stage','Stage','select',STAGES]],{stage:l.stage,followup:dayAdd(3)},d=>{
  const rec={...l,activities:[{at:nowIso(),by:me().name,type:d.type,note:d.note},...(l.activities||[])],stage:d.stage,followup:d.followup};won(rec,l.stage);saveLead_(rec);salesRender()})}
const ldlg=document.createElement('dialog');ldlg.className='record-form wide';document.body.append(ldlg);
function detail(id){const l=leads.find(x=>x.id===id);if(!l)return;const s=(a,t)=>`<button type="button" data-s="${a}" data-id="${E(id)}">${t}</button>`,tel=(l.phone||'').replace(/[^\d+]/g,'');
 ldlg.innerHTML=`<h2>${E(l.company)}</h2><p>${E([l.contact,l.interest,l.source,l.campaign&&'Campaign: '+l.campaign].filter(Boolean).join(' · '))}<br><b>${E(l.stage)}</b> · ${fmtKES(l.amount)} · Owner ${E(l.owner||'unassigned')} · Follow-up ${E(l.followup||'not set')}</p><p>${tel?`<a href="tel:${tel}">Call</a> · <a href="https://wa.me/${tel.replace('+','')}" target="_blank" rel="noopener">WhatsApp</a>`:''} ${l.email?`· <a href="mailto:${E(l.email)}">Email</a>`:''}</p><p>${E(l.notes||'')}</p><h3>Activity</h3>${(l.activities||[]).map(a=>row(E(a.type)+' · '+E(a.by),new Date(a.at).toLocaleString('en-KE')+' · '+E(a.note))).join('')||'<p>No activity yet.</p>'}<menu>${s('log',id&&'Log activity')}${s('edit','Edit')}${mgr()?s('del','Delete'):''}<button type="button" class="secondary-action" data-s="x">Close</button></menu>`;if(!ldlg.open)ldlg.showModal()}
const card=l=>`<button type="button" class="lead-chip" data-s="open" data-id="${E(l.id)}"><b>${E(l.company)}</b><small>${E(l.stage)} · ${fmtKES(l.amount)}${l.owner?' · '+E(l.owner):''}</small><small>${l.followup?'Follow-up '+E(l.followup):'No follow-up'}</small></button>`;
function salesRender(){const L=myLeads(),t=today(),openL=L.filter(l=>OPENST.includes(l.stage)),T=['Today','Pipeline','List'].map(x=>`<button type="button" data-s="tab" data-id="${x}" class="${x===stab?'on':''}">${x}</button>`).join('');
 let body='';
 if(stab==='Today'){const g=(n,a)=>a.length?`<h3>${n} (${a.length})</h3><div class="chips">${a.map(card).join('')}</div>`:'',f=l=>l.followup;
  body=g('Overdue',openL.filter(l=>f(l)&&f(l)<t))+g('Due today',openL.filter(l=>f(l)===t))+g('Next 7 days',openL.filter(l=>f(l)>t&&f(l)<=dayAdd(7)))+g('No follow-up set',openL.filter(l=>!f(l)))||'<p>Nothing due. Add leads or set follow-ups.</p>'}
 if(stab==='Pipeline')body=`<div class="board">${STAGES.map(s=>{const a=L.filter(l=>l.stage===s);return `<div class="bcol"><h3>${s} · ${a.length}</h3><small>${fmtKES(a.reduce((x,l)=>x+(+l.amount||0),0))}</small>${a.map(card).join('')}</div>`}).join('')}</div>`;
 if(stab==='List'){const q=sq.toLowerCase(),a=L.filter(l=>(!sstage||l.stage===sstage)&&JSON.stringify([l.company,l.contact,l.phone,l.owner]).toLowerCase().includes(q));
  body=`<div class="table-tools"><input id="sq" placeholder="Search..." value="${E(sq)}"><select id="sst"><option value="">All stages</option>${opts(STAGES,sstage)}</select><button type="button" data-s="csv">Export CSV</button></div><div class="chips">${a.map(card).join('')||'<p>No leads match.</p>'}</div>`}
 const due=openL.filter(l=>l.followup&&l.followup<=t).length;
 $('#leadsView').innerHTML=`<div class="metric-grid"><article class="metric-card"><span>Open leads</span><strong>${openL.length}</strong></article><article class="metric-card"><span>Follow-ups due</span><strong>${due}</strong></article><article class="metric-card"><span>Pipeline value</span><strong>${fmtKES(openL.reduce((x,l)=>x+(+l.amount||0),0))}</strong></article><article class="metric-card"><span>Won this month</span><strong>${L.filter(l=>l.wonAt?.startsWith(t.slice(0,7))).length}</strong></article></div><div class="module-toolbar"><h2>Sales CRM</h2><button type="button" class="primary-action" data-s="new">＋ Add lead</button></div><div class="tabs">${T}</div><div class="erp-panel">${body}</div>`;
 kpiRender();mktRender()}
function stats(u,m){const mine=leads.filter(l=>l.owner===u||l.createdBy===u),tg=col('targets').find(x=>x.user===u)||{},wl=mine.filter(l=>l.wonAt?.startsWith(m));
 const lost=mine.filter(l=>l.stage==='Lost').length,wonAll=mine.filter(l=>l.stage==='Won').length;
 return{leads:mine.filter(l=>(l.createdAt||l.updatedAt||'').startsWith(m)).length,acts:leads.reduce((a,l)=>a+(l.activities||[]).filter(x=>x.by===u&&x.at.startsWith(m)).length,0),won:wl.length,value:wl.reduce((a,l)=>a+(+l.amount||0),0),conv:wonAll+lost?Math.round(100*wonAll/(wonAll+lost)):0,overdue:mine.filter(l=>OPENST.includes(l.stage)&&l.followup&&l.followup<today()).length,pipe:mine.filter(l=>OPENST.includes(l.stage)).reduce((a,l)=>a+(+l.amount||0),0),tg}}
const bar=(v,t)=>t?`<div class="bar"><i style="width:${Math.min(100,100*v/t)}%"></i></div><small>${Math.round(100*v/t)}% of target ${t.toLocaleString()}</small>`:'<small>No target set</small>';
function kpiRender(){const m=($('#kpiMonth')?.value)||today().slice(0,7),us=mgr()?[...new Set([...salesUsers(),...leads.map(l=>l.owner).filter(Boolean)])]:[me().name];
 $('#kpiView').innerHTML=`<div class="module-toolbar"><div><h2>Sales KPIs</h2><p>Results against monthly targets</p></div><span><input type="month" id="kpiMonth" value="${m}">${mgr()?'<button type="button" class="primary-action" data-s="target">Set targets</button>':''}</span></div><div class="kpis">${us.map(u=>{const s=stats(u,m);return `<div class="erp-panel"><h2>${E(u)}</h2><p>Won value ${fmtKES(s.value)}</p>${bar(s.value,+s.tg.revenue)}<p>Leads added: <b>${s.leads}</b></p>${bar(s.leads,+s.tg.leads)}<p>Activities logged: <b>${s.acts}</b></p>${bar(s.acts,+s.tg.activities)}<p>Deals won <b>${s.won}</b> · Conversion <b>${s.conv}%</b> · Open pipeline <b>${fmtKES(s.pipe)}</b> · <span class="${s.overdue?'followup-due':''}">Overdue follow-ups <b>${s.overdue}</b></span></p></div>`}).join('')||'<p>Add Sales users under Users.</p>'}</div>`}
function mktRender(){const sp=n=>col('campaigns').filter(c=>c.status!==n);
 const rows=col('campaigns').map(c=>{const ls=leads.filter(l=>l.campaign===c.name),w=ls.filter(l=>l.stage==='Won'),rev=w.reduce((a,l)=>a+(+l.amount||0),0),sp_=+c.spent||0;
  return row(`${E(c.name)} · ${E(c.channel)} · ${E(c.status)}`,`${E(c.start||'')} to ${E(c.end||'')} · Budget ${fmtKES(c.budget)} · Spent ${fmtKES(sp_)}<br>${ls.length} leads · ${w.length} won · Revenue ${fmtKES(rev)}${ls.length&&sp_?' · Cost per lead '+fmtKES(sp_/ls.length):''}${sp_?' · ROI '+Math.round(100*(rev-sp_)/sp_)+'%':''}`,mgr()?`<button type="button" data-s="camp" data-id="${E(c.id)}">Edit</button>`:'')}).join('');
 const src=[...new Set(leads.map(l=>l.source).filter(Boolean))].map(s=>{const a=leads.filter(l=>l.source===s),w=a.filter(l=>l.stage==='Won');return row(E(s),`${a.length} leads · ${w.length} won · ${fmtKES(w.reduce((x,l)=>x+(+l.amount||0),0))}`)}).join('');
 const tasks=col('mktasks').filter(k=>mgr()||k.owner===me().name).sort((a,b)=>a.due.localeCompare(b.due)).map(k=>row(`${E(k.title)}`,`Due ${E(k.due)} · ${E(k.owner||'')}${k.campaign?' · '+E(k.campaign):''}`,`<select data-mt="${E(k.id)}">${opts(['To do','Doing','Done'],k.status)}</select>`)).join('');
 $('#marketingView').innerHTML=`<div class="module-toolbar"><div><h2>Marketing</h2><p>Plan campaigns, track what brings in business.</p></div>${mgr()?'<span><button type="button" class="primary-action" data-s="camp">＋ Campaign</button> <button type="button" class="secondary-action" data-s="mtask">＋ Task</button></span>':''}</div><div class="erp-panel"><h2>Campaigns</h2>${rows||'<p>No campaigns yet.</p>'}</div><div class="erp-panel"><h2>Marketing tasks</h2>${tasks||'<p>No tasks.</p>'}</div><div class="erp-panel"><h2>Lead sources</h2>${src||'<p>No leads yet.</p>'}</div>`}
function remind(){const u=me().name;if(!u)return;const key=u+today();if(col('remind').includes(key))return;
 const n=myLeads().filter(l=>OPENST.includes(l.stage)&&l.followup&&l.followup<=today()).length,k=col('mktasks').filter(x=>x.owner===u&&x.status!=='Done'&&x.due<=today()).length;col('remind').push(key);
 if(n||k){send([u],[n&&n+' lead follow-up(s) due',k&&k+' marketing task(s) due'].filter(Boolean).join(' and '),n?'leadsView':'marketingView');col('notes')[0].by='System'}saveDB()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const a=b.dataset.s,id=b.dataset.id,l=leads.find(x=>x.id===id);
 if(a==='tab'){stab=id;salesRender()}if(a==='new')leadForm({});if(a==='open')detail(id);if(a==='x')ldlg.close();
 if(a==='log'){ldlg.close();logForm(l)}if(a==='edit'){ldlg.close();leadForm(l)}
 if(a==='del')ask('Delete '+l.company+'? This cannot be undone.',{danger:1,ok:'Delete'}).then(ok=>{if(!ok)return;leads=leads.filter(x=>x.id!==id);persistLeads();ldlg.close();salesRender();gridRender()});
 if(a==='csv')csvDownload('Leads',myLeads().map(({activities,...r})=>r));
 if(a==='target'){const us=salesUsers();if(!us.length)return alert('Add Sales users first.');form('Monthly targets',[['user','Salesperson','select',us],['revenue','Won value target (KES)','number'],['leads','New leads target','number'],['activities','Activities target','number']],{},d=>{const t=col('targets'),i=t.findIndex(x=>x.user===d.user);if(i<0)t.push(d);else t[i]=d;saveDB();kpiRender()})}
 if(a==='camp'){const o=col('campaigns').find(x=>x.id===id)||{};form(id?'Edit campaign':'New campaign',[['name','Campaign name'],['channel','Channel','select',CHAN],['status','Status','select',['Planned','Active','Done']],['start','Start','date',null,true],['end','End','date',null,true],['budget','Budget (KES)','number',null,true],['spent','Spent so far (KES)','number',null,true],['goal','Goal','text',null,true]],{status:'Planned',...o},d=>{put('campaigns',{...o,...d});mktRender()})}
 if(a==='mtask')form('Marketing task',[['title','Task'],['due','Due date','date'],['owner','Assigned to','select',users().map(u=>u.name)],['campaign','Campaign','select',['',...col('campaigns').map(c=>c.name)],true],['status','Status','select',['To do','Doing','Done']]],{status:'To do',due:today()},d=>{put('mktasks',d);if(d.owner!==me().name)send([d.owner],'New marketing task: '+d.title,'marketingView');mktRender()})});
document.addEventListener('input',e=>{if(e.target.id==='sq'){sq=e.target.value;const p=e.target.selectionStart;salesRender();const n=$('#sq');n.focus();n.setSelectionRange(p,p)}});
document.addEventListener('change',e=>{if(e.target.id==='sst'){sstage=e.target.value;salesRender()}if(e.target.id==='kpiMonth')kpiRender();const id=e.target.dataset.mt;if(id){put('mktasks',{...col('mktasks').find(x=>x.id===id),status:e.target.value});mktRender()}});
function labelise(){document.querySelectorAll('.erp-table:not(.lead-register)').forEach(tb=>{if(!tb.tHead)return;const h=[...tb.tHead.rows[0].cells].map(c=>c.textContent);tb.tBodies[0]?.querySelectorAll('tr').forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.label=h[i]||''))})}
const rt0=window.renderTable;window.renderTable=t=>{rt0(t);labelise()};
section('kpiView','leadsView','◔','Sales KPIs');section('marketingView','kpiView','✦','Marketing');viewTitles.leadsView='Sales CRM';$('.side-link[data-view=leadsView]').innerHTML='<span>◎</span> Sales CRM';

/* GRIDS, DASHBOARDS, REPORTS, NAV, ARCHIVE */
const PAL=['#087dbb','#14a98a','#e0a100','#c62828','#7b4bb5','#e0702a','#26a7cf','#5b6f82'],nf=v=>Number(v).toLocaleString('en-KE',{maximumFractionDigits:0});
let ctype='bar',cmetric='';
function chartSVG(data,type){data=data.filter(d=>d[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,12);if(!data.length)return '';const tot=data.reduce((a,d)=>a+d[1],0),max=data[0][1];
 if(type==='donut'){let off=0;const R=70,C=2*Math.PI*R,arcs=data.map((d,i)=>{const len=d[1]/tot*C,s=`<circle r="${R}" cx="90" cy="90" fill="none" stroke="${PAL[i%8]}" stroke-width="30" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 90 90)"/>`;off+=len;return s}).join('');
  return `<div class="donut"><svg viewBox="0 0 180 180" role="img" aria-label="Donut chart">${arcs}<text x="90" y="88" text-anchor="middle" class="dt">${nf(tot)}</text><text x="90" y="106" text-anchor="middle" class="ds">total</text></svg><ul>${data.map((d,i)=>`<li><i style="background:${PAL[i%8]}"></i>${E(d[0])} <b>${nf(d[1])}</b> <small>${Math.round(100*d[1]/tot)}%</small></li>`).join('')}</ul></div>`}
 return `<svg class="bars" viewBox="0 0 620 ${data.length*26+4}" role="img" aria-label="Bar chart">${data.map((d,i)=>{const w=Math.max(2,d[1]/max*360);return `<text x="0" y="${i*26+17}" class="bl">${E(String(d[0]).slice(0,24))}</text><rect x="170" y="${i*26+4}" width="${w}" height="18" rx="3" fill="${PAL[i%8]}"/><text x="${176+w}" y="${i*26+17}" class="bv">${nf(d[1])}</text>`}).join('')}</svg>`}
function chartPanel(rows){if(!rows.length)return '';const keys=Object.keys(rows[0]),nums=keys.filter(k=>typeof rows[0][k]==='number');let lab=keys.find(k=>typeof rows[0][k]!=='number'),met,data;
 if(nums.length){met=nums.includes(cmetric)?cmetric:nums[0];data=rows.map(r=>[String(r[lab]??''),+r[met]||0])}
 else{const k=['Status','Result','Stage','Department','Category','Type','Contract'].find(x=>keys.includes(x));if(!k)return '';met='Count';const m={};rows.forEach(r=>{const v=r[k]||'(none)';m[v]=(m[v]||0)+1});data=Object.entries(m)}
 const svg=chartSVG(data,ctype);if(!svg)return '';
 return `<div class="erp-panel"><div class="panel-heading"><h2>Chart: ${E(met)}</h2><span class="ctl">${nums.length>1?`<select id="cMet">${nums.map(n=>`<option ${n===met?'selected':''}>${E(n)}</option>`).join('')}</select>`:''}<button type="button" data-c="bar" class="${ctype==='bar'?'on':''}">Bars</button><button type="button" data-c="donut" class="${ctype==='donut'?'on':''}">Donut</button></span></div>${svg}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){ctype=b.dataset.c;reportsRender();paintAll()}});
document.addEventListener('change',e=>{if(e.target.id==='cMet'){cmetric=e.target.value;reportsRender();paintAll()}});
const PILLT=new Set(['Status','Stage','Priority','Result','Contract']),pcls=v=>{v=String(v||'').toLowerCase();return /pend|request|waiting|progress|doing|quotation|negotiat|needs|draft/.test(v)?'a':/lost|reject|exited|high|reorder|overdue/.test(v)?'r':/won|complete|approved|issued|fixed|closed|active|done|paid|^ok$/.test(v)?'g':/low|inactive/.test(v)?'n':'b'};
const donutBox=(t,d)=>`<div class="erp-panel"><h2>${t}</h2>${chartSVG(d,'donut')||'<p>No data yet.</p>'}</div>`,cnt=(a,f)=>{const m={};a.forEach(x=>{const k=f(x)||'(none)';m[k]=(m[k]||0)+1});return Object.entries(m)};

const G={},cc=(t,get,x={})=>({t,get,...x}),hb=(b,id,t)=>`<button type="button" data-h="${b}" data-id="${E(id)}">${t}</button>`;
function gridHTML(id,rows,cols,o={}){const s=G[id]=Object.assign(G[id]||{q:'',f:{},sort:null,dir:1,page:0},{rows,cols,o});
 return `<div class="gtool"><input class="gq" data-gid="${id}" placeholder="Search..." value="${E(s.q)}">${cols.filter(c=>c.f).map(c=>`<select class="gf" data-gid="${id}" data-col="${E(c.t)}"><option value="">${E(c.t)}: all</option>${[...new Set(rows.map(r=>String(c.get(r)??'')).filter(Boolean))].sort().map(v=>`<option ${s.f[c.t]===v?'selected':''}>${E(v)}</option>`).join('')}</select>`).join('')}<button type="button" data-g="csv" data-gid="${id}">Export CSV</button></div><div id="gb-${id}"></div>`}
function gridPaint(id){const s=G[id],el=document.getElementById('gb-'+id);if(!el)return;
 let a=s.rows.filter(r=>s.cols.every(c=>!s.f[c.t]||String(c.get(r)??'')===s.f[c.t])&&(!s.q||s.cols.map(c=>c.get(r)).join(' ').toLowerCase().includes(s.q.toLowerCase())));
 if(s.sort!=null){const c=s.cols[s.sort];a=[...a].sort((x,y)=>(c.num?(+c.get(x)||0)-(+c.get(y)||0):String(c.get(x)??'').localeCompare(String(c.get(y)??''),undefined,{numeric:true}))*s.dir)}
 const N=25,pages=Math.max(1,Math.ceil(a.length/N));s.page=Math.min(s.page,pages-1);s.view=a;
 el.innerHTML=`<div class="gwrap"><table class="xl"><thead><tr>${s.cols.map((c,i)=>`<th data-g="sort" data-gid="${id}" data-i="${i}">${E(c.t)}${s.sort===i?(s.dir>0?' ▲':' ▼'):''}</th>`).join('')}${s.o.act||(is('Admin')&&COLL[id])?'<th></th>':''}</tr></thead><tbody>${a.slice(s.page*N,s.page*N+N).map((r,j)=>`<tr data-g="row" data-gid="${id}" data-i="${s.page*N+j}">${s.cols.map(c=>`<td>${c.html?c.html(r):PILLT.has(c.t)&&c.get(r)?`<span class="pill p-${pcls(c.get(r))}">${E(c.get(r))}</span>`:E(c.get(r)??'')}</td>`).join('')}${s.o.act||(is('Admin')&&COLL[id])?`<td class="xa">${s.o.act?s.o.act(r):''}${adm(id,r)}</td>`:''}</tr>`).join('')||'<tr><td colspan="99" class="empty-cell">No matching records.</td></tr>'}</tbody></table></div><div class="gpager">${a.length} of ${s.rows.length} records · <button type="button" data-g="pg" data-gid="${id}" data-d="-1">‹</button> Page ${s.page+1} of ${pages} <button type="button" data-g="pg" data-gid="${id}" data-d="1">›</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const id=b.dataset.gid,s=G[id],g=b.dataset.g;if(!s)return;
 if(g==='sort'){const i=+b.dataset.i;s.dir=s.sort===i?-s.dir:1;s.sort=i;gridPaint(id)}
 if(g==='pg'){s.page=Math.max(0,s.page+ +b.dataset.d);gridPaint(id)}
 if(g==='csv')csvDownload(id,s.view.map(r=>Object.fromEntries(s.cols.map(c=>[c.t,c.get(r)]))));
 if(g==='row'&&s.o.onRow&&!e.target.closest('button,select,a,input'))s.o.onRow(s.view[+b.dataset.i])});
document.addEventListener('input',e=>{if(e.target.classList.contains('gq')){const s=G[e.target.dataset.gid];s.q=e.target.value;s.page=0;gridPaint(e.target.dataset.gid)}});
document.addEventListener('change',e=>{if(e.target.classList.contains('gf')){const s=G[e.target.dataset.gid];s.f[e.target.dataset.col]=e.target.value;s.page=0;gridPaint(e.target.dataset.gid)}});
document.addEventListener('click',e=>{const th=e.target.closest('.erp-table th');if(!th||th.closest('.lead-register'))return;const tb=th.closest('table'),i=th.cellIndex,d=th.dataset.d=th.dataset.d==='1'?'-1':'1';[...tb.tBodies[0].rows].sort((a,b)=>(a.cells[i]?.textContent||'').localeCompare(b.cells[i]?.textContent||'',undefined,{numeric:true})*d).forEach(r=>tb.tBodies[0].append(r))});
const P=v=>[...document.querySelectorAll('#'+v+' > .erp-panel')].pop(),put_=(v,id,rows,cols,o)=>{const p=P(v);if(p)p.innerHTML=gridHTML(id,rows,cols,o)};
const stat=(id,list)=>`<select data-status="${E(id)}" aria-label="Status">${opts(list,'')}</select>`;
function gridRender(){const t=today(),boss_=is('Admin','Manager');
 put_('serviceView','jobs',myJobs(),[cc('Job',j=>j.id),cc('Customer',j=>j.customer),cc('Equipment / issue',j=>j.equipment),cc('Type',j=>j.type,{f:1}),cc('Technician',j=>j.technician||'Unassigned',{f:1}),cc('Priority',j=>j.priority,{f:1}),cc('Status',j=>j.status,{f:1}),cc('Date',j=>j.date)],{act:j=>`<select data-status="${E(j.id)}" aria-label="Status" ${['Completed','Closed'].includes(j.status)&&!is('Admin')?'disabled title="Locked"':''}>${opts(is('Technician')?JOB.slice(1,4):JOB,j.status)}</select>`+(['Completed','Closed'].includes(j.status)?(is('Admin')?btn('reopen',j.id,'Reopen'):'<span class="lock">🔒</span>'):is('Technician')?btn('sheet',j.id,'Worksheet'):btn('edit',j.id,'Assign'))+(is('Admin')?btn('del',j.id,'×'):'')});
 put_('worksheetView','ws',col('worksheets').filter(w=>!is('Technician')||w.technician===me().name),[cc('Sheet',w=>w.id),cc('Customer',w=>w.customer),cc('Technician',w=>w.technician,{f:1}),cc('Date',w=>w.date),cc('Result',w=>w.fixed||w.outcome,{f:1}),cc('Signed by',w=>w.signer)],{act:w=>btn('view',w.id,'View'),onRow:w=>viewSheet(w)});
 put_('spareView','sp',col('spares').filter(s=>!is('Technician')||s.createdBy===me().name),[cc('Part',s=>s.item),cc('Qty',s=>s.qty,{num:1}),cc('Requested by',s=>s.createdBy,{f:1}),cc('Job',s=>s.job),cc('Status',s=>s.status,{f:1})],{act:s=>(s.status==='Requested'&&boss_?btn('sOk',s.id,'Approve')+btn('sNo',s.id,'Reject'):'')+(s.status==='Approved'&&is('Admin','Stores')?btn('issue',s.id,'Issue'):'')});
 put_('leaveView','lv',col('leave').filter(l=>boss_||is('HR')||l.createdBy===me().name),[cc('Employee',l=>l.createdBy,{f:1}),cc('Type',l=>l.kind,{f:1}),cc('From',l=>l.from),cc('To',l=>l.to),cc('Days',l=>l.days??workdays(l.from,l.to),{num:1}),cc('Status',l=>l.status,{f:1})],{act:l=>l.status==='Requested'&&(boss_||is('HR'))&&(l.createdBy!==me().name||is('Admin'))?btn('lOk',l.id,'Approve')+btn('lNo',l.id,'Reject'):''});
 const emps=col('employees'),pay=hrStaff();
 if(tab==='Employees')put_('hrView','emp',emps,[cc('Name',e=>e.name),cc('No',e=>e.empNo),cc('Job title',e=>e.title),cc('Department',e=>e.dept,{f:1}),cc('Contract',e=>e.kind,{f:1}),cc('Phone',e=>e.phone),cc('Status',e=>e.status,{f:1}),...(pay?[cc('Basic (KES)',e=>e.basic,{num:1})]:[]),cc('Leave left',e=>balance(e.username),{num:1})],{act:e=>pay?hb('emp',e.id,'Edit'):''});
 if(tab==='Advances')put_('hrView','adv',col('advances'),[cc('Employee',a=>a.employee,{f:1}),cc('Amount',a=>a.amount,{num:1}),cc('Instalment',a=>a.instalment,{num:1}),cc('Balance',a=>a.balance,{num:1})]);
 if(tab==='Records')put_('hrView','rec',col('hrnotes'),[cc('Employee',n=>n.employee,{f:1}),cc('Type',n=>n.type,{f:1}),cc('Date',n=>n.date),cc('Details',n=>n.details),cc('Follow-up',n=>n.follow)]);
 if(tab==='Attendance')put_('hrView','att',col('attendance'),[cc('Person',a=>a.user,{f:1}),cc('Date',a=>a.date),cc('In',a=>a.in),cc('Out',a=>a.out)]);
 if(stab!=='Pipeline'){const L=myLeads(),rows=stab==='Today'?L.filter(l=>OPENST.includes(l.stage)&&(!l.followup||l.followup<=dayAdd(7))):L;
  put_('leadsView','ld',rows,[cc('Company',l=>l.company),cc('Contact',l=>l.contact),cc('Phone',l=>l.phone),cc('Interest',l=>l.interest,{f:1}),cc('Source',l=>l.source,{f:1}),cc('Stage',l=>l.stage,{f:1}),cc('Value (KES)',l=>l.amount,{num:1}),cc('Follow-up',l=>l.followup||'',{html:l=>l.followup&&l.followup<t&&OPENST.includes(l.stage)?`<b class="followup-due">${E(l.followup)}</b>`:E(l.followup||'')}),cc('Owner',l=>l.owner,{f:1}),cc('Campaign',l=>l.campaign,{f:1})],{onRow:l=>detail(l.id),act:l=>`<button type="button" data-s="log" data-id="${E(l.id)}">Log</button>`})}
 const cs=col('campaigns');if($('#marketingView')&&P('marketingView'))$('#marketingView').innerHTML=`<div class="module-toolbar"><div><h2>Marketing</h2><p>Campaigns, tasks and lead sources</p></div>${mgr()?'<span><button type="button" class="primary-action" data-s="camp">＋ Campaign</button> <button type="button" class="secondary-action" data-s="mtask">＋ Task</button></span>':''}</div><div class="erp-panel"><h2>Campaigns</h2>${gridHTML('camp',cs.map(c=>{const ls=leads.filter(l=>l.campaign===c.name),w=ls.filter(l=>l.stage==='Won'),rev=w.reduce((a,l)=>a+(+l.amount||0),0),sp=+c.spent||0;return{...c,n:ls.length,w:w.length,rev,cpl:ls.length&&sp?Math.round(sp/ls.length):0,roi:sp?Math.round(100*(rev-sp)/sp):0}}),[cc('Campaign',c=>c.name),cc('Channel',c=>c.channel,{f:1}),cc('Status',c=>c.status,{f:1}),cc('Start',c=>c.start),cc('End',c=>c.end),cc('Budget',c=>c.budget,{num:1}),cc('Spent',c=>c.spent,{num:1}),cc('Leads',c=>c.n,{num:1}),cc('Won',c=>c.w,{num:1}),cc('Revenue',c=>c.rev,{num:1}),cc('Cost/lead',c=>c.cpl,{num:1}),cc('ROI %',c=>c.roi,{num:1})],{act:c=>mgr()?`<button type="button" data-s="camp" data-id="${E(c.id)}">Edit</button>`:''})}</div><div class="erp-panel"><h2>Marketing tasks</h2>${gridHTML('mkt',col('mktasks').filter(k=>mgr()||k.owner===me().name),[cc('Task',k=>k.title),cc('Due',k=>k.due),cc('Owner',k=>k.owner,{f:1}),cc('Campaign',k=>k.campaign,{f:1}),cc('Status',k=>k.status,{f:1})],{act:k=>`<select data-mt="${E(k.id)}">${opts(['To do','Doing','Done'],k.status)}</select>`})}</div><div class="erp-panel"><h2>Lead sources</h2>${gridHTML('src',[...new Set(leads.map(l=>l.source).filter(Boolean))].map(s=>{const a=leads.filter(l=>l.source===s),w=a.filter(l=>l.stage==='Won');return{s,n:a.length,w:w.length,v:w.reduce((x,l)=>x+(+l.amount||0),0)}}),[cc('Source',r=>r.s),cc('Leads',r=>r.n,{num:1}),cc('Won',r=>r.w,{num:1}),cc('Won value',r=>r.v,{num:1})])}</div>`;
 dashRender();reportsRender();paintAll()}
const paintAll=()=>Object.keys(G).forEach(gridPaint);
/* Dashboards */
const tile=(l,v,view)=>`<button type="button" class="tile" ${view?`onclick="showView('${view}')"`:''}><span>${l}</span><strong>${v}</strong></button>`;
function dashRender(){const el=$('#dashboardView');if(!el||!me().name)return;const role=me().role,t=today(),m=t.slice(0,7),jobs=col('service'),open=jobs.filter(j=>!['Completed','Closed'].includes(j.status)),mineJ=open.filter(j=>j.technician===me().name),L=myLeads(),openL=L.filter(l=>OPENST.includes(l.stage)),due=openL.filter(l=>l.followup&&l.followup<=t),low=col('items').filter(i=>+i.qty<=+i.reorder),sp=col('spares'),lv=col('leave'),pipe=openL.reduce((a,l)=>a+(+l.amount||0),0),exp=col('expenses').filter(x=>String(x.date).startsWith(m)).reduce((a,x)=>a+(+x.amount||0),0);
 const jobCols=[cc('Job',j=>j.id),cc('Customer',j=>j.customer),cc('Technician',j=>j.technician||'Unassigned'),cc('Priority',j=>j.priority),cc('Status',j=>j.status)];
 const mg=['Admin','Manager'].includes(role),sales=['Sales','SalesManager'].includes(role);
 let tiles,title,rows,cols,view;
 if(mg){tiles=[['Open jobs',open.length,'serviceView'],['Unassigned jobs',open.filter(j=>!j.technician).length,'serviceView'],['Open leads',openL.length,'leadsView'],['Pipeline',fmtKES(pipe),'leadsView'],['Spares to approve',sp.filter(s=>s.status==='Requested').length,'spareView'],['Leave to approve',lv.filter(l=>l.status==='Requested').length,'leaveView'],['Low stock items',low.length,'itemsView'],['Expenses this month',fmtKES(exp),'expensesView']];title='Open jobs';rows=open;cols=jobCols;view='serviceView'}
 else if(role==='Coordinator'){tiles=[['Open jobs',open.length,'serviceView'],['Unassigned',open.filter(j=>!j.technician).length,'serviceView'],['Waiting for spares',jobs.filter(j=>j.status==='Waiting for spares').length,'serviceView'],['Completed this month',jobs.filter(j=>j.status==='Completed'&&String(j.updatedAt||'').startsWith(m)).length,'serviceView'],['Worksheets this month',col('worksheets').filter(w=>w.date.startsWith(m)).length,'worksheetView']];title='Jobs to assign or follow up';rows=[...open].sort((a,b)=>!!a.technician-!!b.technician);cols=jobCols;view='serviceView'}
 else if(role==='Technician'){tiles=[['My open jobs',mineJ.length,'serviceView'],['High priority',mineJ.filter(j=>j.priority==='High').length,'serviceView'],['My worksheets this month',col('worksheets').filter(w=>w.technician===me().name&&w.date.startsWith(m)).length,'worksheetView'],['Spare requests pending',sp.filter(s=>s.createdBy===me().name&&['Requested','Approved'].includes(s.status)).length,'spareView']];title='My open jobs';rows=mineJ;cols=jobCols;view='serviceView'}
 else if(sales){const me_=stats(me().name,m);tiles=[['Open leads',openL.length,'leadsView'],['Follow-ups due',due.length,'leadsView'],['Pipeline',fmtKES(pipe),'leadsView'],['Won this month',me_.won+' · '+fmtKES(me_.value),'kpiView'],['Marketing tasks due',col('mktasks').filter(k=>k.owner===me().name&&k.status!=='Done'&&k.due<=t).length,'marketingView']];title='Follow-ups due';rows=due;cols=[cc('Company',l=>l.company),cc('Contact',l=>l.contact),cc('Phone',l=>l.phone),cc('Stage',l=>l.stage),cc('Follow-up',l=>l.followup),cc('Value',l=>l.amount)];view='leadsView'}
 else if(role==='Accounts'){tiles=[['Expenses this month',fmtKES(exp),'expensesView'],['Quotes and invoices saved',JSON.parse(localStorage.getItem('clyntec:docs')||'[]').length,'quotationView'],['Suppliers',col('suppliers').length,'suppliersView'],['Payroll runs',col('payroll').length,'payrollView']];title='Latest expenses';rows=col('expenses').slice(0,15);cols=[cc('Date',x=>x.date),cc('Expense',x=>x.name),cc('Category',x=>x.category),cc('Amount',x=>x.amount)];view='expensesView'}
 else if(role==='Stores'){tiles=[['Stock items',col('items').length,'itemsView'],['Low stock',low.length,'itemsView'],['Spares to issue',sp.filter(s=>s.status==='Approved').length,'spareView'],['Total units',col('items').reduce((a,i)=>a+(+i.qty||0),0),'itemsView']];title='Low stock';rows=low;cols=[cc('Item',i=>i.name),cc('Category',i=>i.category),cc('Qty',i=>i.qty),cc('Reorder at',i=>i.reorder)];view='itemsView'}
 else{tiles=[['Active staff',col('employees').filter(e=>e.status!=='Exited').length,'hrView'],['Leave to approve',lv.filter(l=>l.status==='Requested').length,'leaveView'],['Payroll this month',col('payroll').find(r=>r.month===m)?.status||'Not started','payrollView'],['Advances outstanding',fmtKES(col('advances').reduce((a,x)=>a+(+x.balance||0),0)),'hrView']];title='Leave requests waiting';rows=lv.filter(l=>l.status==='Requested');cols=[cc('Employee',l=>l.createdBy),cc('Type',l=>l.kind),cc('From',l=>l.from),cc('To',l=>l.to)];view='leaveView'}
 tiles.push(['Leave days left',balance(me().name),'mypayView']);const repName=mg||role==='Coordinator'?'Open jobs':sales?'Follow-ups due':role==='Accounts'?'Expense list':role==='Stores'?'Low stock':role==='HR'?'Leave requests':'';
 el.innerHTML=`<div class="welcome-strip"><div><h2>Hello, ${E(me().name)}</h2><p>${E(role)} · ${new Date().toLocaleDateString('en-KE',{weekday:'long',day:'numeric',month:'long'})}</p></div><button type="button" class="welcome-chip" data-h="clock" data-id="">Clock in / out</button></div><div class="metric-grid tiles">${tiles.map(x=>tile(...x)).join('')}</div><div class="erp-panel"><div class="panel-heading"><h2>${title}</h2><span><button type="button" class="small-action" onclick="showView('${view}')">Open →</button>${repName?` <button type="button" class="small-action" onclick="openReport('${repName}')">Report</button>`:''}</span></div>${gridHTML('dash',rows,cols,{onRow:view==='leadsView'?l=>detail(l.id):null})}</div>${mg?`<div class="dash2">${donutBox('Jobs by status',cnt(jobs,j=>j.status))}${donutBox('Leads by stage',cnt(leads,l=>l.stage))}</div>`:role==='Coordinator'?donutBox('Jobs by status',cnt(jobs,j=>j.status)):sales?donutBox('My leads by stage',cnt(L,l=>l.stage)):''}`}
window.renderDashboard=()=>{};
/* Reports */
const sumBy=(rows,key,fn)=>{const o={};rows.forEach(r=>{const k=key(r)||'(none)',v=fn(r);o[k]=o[k]||{Group:k};for(const f in v)o[k][f]=(o[k][f]||0)+v[f]});return Object.values(o)};
const FIN=['Admin','Manager','Accounts'],SAL=['Admin','Manager','SalesManager'],OPS=['Admin','Manager','Coordinator'],HRR=['Admin','Manager','HR'];
const rng=()=>[$('#rFrom')?.value||'',$('#rTo')?.value||''],inR=d=>{const [f,t]=rng(),x=String(d||'').slice(0,10);return(!f||!x||x>=f)&&(!t||!x||x<=t)};
const REPORTS=[
['Leads by stage',SAL,()=>sumBy(leads.filter(l=>inR(l.createdAt||l.updatedAt)),l=>l.stage,l=>({Leads:1,Value:+l.amount||0}))],
['Leads by source',SAL,()=>sumBy(leads.filter(l=>inR(l.createdAt||l.updatedAt)),l=>l.source,l=>({Leads:1,Won:l.stage==='Won'?1:0,'Won value':l.stage==='Won'?+l.amount||0:0}))],
['Sales by salesperson',SAL,()=>sumBy(leads.filter(l=>inR(l.createdAt||l.updatedAt)),l=>l.owner,l=>({Leads:1,Won:l.stage==='Won'?1:0,Lost:l.stage==='Lost'?1:0,'Won value':l.stage==='Won'?+l.amount||0:0}))],
['Won deals',SAL,()=>leads.filter(l=>l.stage==='Won'&&inR(l.wonAt)).map(l=>({Company:l.company,Owner:l.owner,Value:+l.amount||0,Won:(l.wonAt||'').slice(0,10),Source:l.source}))],
['Open jobs',OPS,()=>col('service').filter(j=>!['Completed','Closed'].includes(j.status)&&inR(j.date)).map(j=>({Job:j.id,Customer:j.customer,Technician:j.technician||'Unassigned',Priority:j.priority,Status:j.status,Date:j.date}))],
['Open leads and pipeline',SAL,()=>leads.filter(l=>OPENST.includes(l.stage)).map(l=>({Company:l.company,Owner:l.owner||'',Stage:l.stage,Value:+l.amount||0,'Follow-up':l.followup||''}))],
['Follow-ups due',SAL,()=>leads.filter(l=>OPENST.includes(l.stage)&&l.followup&&l.followup<=today()).map(l=>({Company:l.company,Owner:l.owner||'',Stage:l.stage,Value:+l.amount||0,'Follow-up':l.followup}))],
['Spare requests',[...OPS,'Stores'],()=>col('spares').map(x=>({Part:x.item,Qty:+x.qty||0,'Requested by':x.createdBy,Job:x.job||'',Status:x.status}))],
['Leave requests',HRR,()=>col('leave').map(l=>({Employee:l.createdBy,Type:l.kind,From:l.from,To:l.to,Days:l.days??workdays(l.from,l.to),Status:l.status}))],
['Low stock',[...FIN,'Stores'],()=>col('items').filter(i=>+i.qty<=+i.reorder).map(i=>({Item:i.name,Category:i.category,Qty:+i.qty||0,'Reorder level':+i.reorder||0}))],
['Campaign performance',SAL,()=>col('campaigns').map(c=>{const ls=leads.filter(l=>l.campaign===c.name),w=ls.filter(l=>l.stage==='Won');return{Campaign:c.name,Channel:c.channel,Status:c.status,Spent:+c.spent||0,Leads:ls.length,Won:w.length,Revenue:w.reduce((a,l)=>a+(+l.amount||0),0)}})],
['Marketing tasks',SAL,()=>col('mktasks').map(k=>({Task:k.title,Owner:k.owner,Due:k.due,Status:k.status}))],
['Advances outstanding',['Admin','HR','Accounts'],()=>col('advances').filter(a=>a.balance>0).map(a=>({Employee:a.employee,Amount:+a.amount||0,Instalment:+a.instalment||0,Balance:+a.balance||0}))],
['Attendance',HRR,()=>col('attendance').filter(a=>inR(a.date)).map(a=>({Person:a.user,Date:a.date,In:a.in||'',Out:a.out||''}))],
['Quotes and invoices',[...FIN,...SAL],()=>JSON.parse(localStorage.getItem('clyntec:docs')||'[]').map(d=>({Number:d.number,Client:d.client?.name||'',Type:d.type,Items:(d.items||[]).length,Approval:d.req?.status||''}))],
['Customer list',[...SAL,'Accounts','Coordinator'],()=>col('customers').map(({id,demo,...c})=>c)],
['Jobs by technician',OPS,()=>sumBy(col('service').filter(j=>inR(j.date)),j=>j.technician||'Unassigned',j=>({Jobs:1,Completed:['Completed','Closed'].includes(j.status)?1:0,Open:['Completed','Closed'].includes(j.status)?0:1}))],
['Jobs by status',OPS,()=>sumBy(col('service').filter(j=>inR(j.date)),j=>j.status,()=>({Jobs:1}))],
['Worksheets',OPS,()=>col('worksheets').filter(w=>inR(w.date)).map(w=>({Date:w.date,Customer:w.customer,Technician:w.technician,Result:w.fixed||w.outcome,Mono:w.mono,Color:w.color,Signed:w.signer}))],
['Stock valuation',[...FIN,'Stores'],()=>col('items').map(i=>({Item:i.name,Category:i.category,Qty:+i.qty||0,'Unit cost':+i.cost||0,Value:(+i.qty||0)*(+i.cost||0),Status:+i.qty<=+i.reorder?'Reorder':'OK'}))],
['Expenses by category',FIN,()=>sumBy(col('expenses').filter(x=>inR(x.date)),x=>x.category,x=>({Amount:+x.amount||0,Count:1}))],
['Expense list',FIN,()=>col('expenses').filter(x=>inR(x.date)).map(({id,demo,...x})=>x)],
['Leave taken',HRR,()=>sumBy(col('leave').filter(l=>l.status==='Approved'&&inR(l.from)),l=>l.createdBy,l=>({Days:l.days??workdays(l.from,l.to)}))],
['Staff list',HRR,()=>col('employees').map(e=>({Name:e.name,No:e.empNo,Title:e.title,Department:e.dept,Contract:e.kind,Start:e.start,Phone:e.phone,Status:e.status}))],
['Payroll summary',['Admin','HR','Accounts'],()=>col('payroll').map(r=>({Month:r.month,Status:r.status,Staff:r.lines.length,Gross:sum(r,'gross'),PAYE:sum(r,'paye'),NSSF:sum(r,'nssf'),SHIF:sum(r,'shif'),'Housing levy':sum(r,'ahl'),Net:sum(r,'net')}))]];
let rsel=0;
const COLL={jobs:'service',ws:'worksheets',sp:'spares',lv:'leave',emp:'employees',adv:'advances',rec:'hrnotes',att:'attendance',camp:'campaigns',mkt:'mktasks'},NOEDIT=new Set(['jobs','emp','camp']);
const adm=(g,r)=>is('Admin')&&COLL[g]&&r.id?`${NOEDIT.has(g)?'':`<button type="button" data-ad="edit" data-col="${COLL[g]}" data-id="${E(r.id)}">Edit</button>`}<button type="button" data-ad="del" data-col="${COLL[g]}" data-id="${E(r.id)}">×</button>`:'';
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ad]');if(!b)return;const c=b.dataset.col,id=b.dataset.id,r=col(c).find(x=>x.id===id);if(!r)return;
 if(b.dataset.ad==='del'){if(await ask('Delete this record permanently? This cannot be undone.',{danger:1,ok:'Delete'})){erpDB[c]=col(c).filter(x=>x.id!==id);saveDB();__app.refresh()}return}
 const skip=new Set(['id','_ts','createdAt','createdBy','updatedAt','updatedBy','demo','signature','read','arch','gone','to','lines','activities']),keys=Object.keys(r).filter(k=>!skip.has(k)&&typeof r[k]!=='object');
 form('Edit record',keys.map(k=>[k,k,typeof r[k]==='number'?'number':'text',null,true]),r,d=>{const n={...r};keys.forEach(k=>n[k]=typeof r[k]==='number'?+d[k]||0:d[k]);put(c,n);__app.refresh()})});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a=reopen]');if(!b||!is('Admin'))return;const j=col('service').find(x=>x.id===b.dataset.id);if(j&&await ask(`Reopen job ${j.id} (${j.customer})? It will go back to "In progress".`,{ok:'Reopen job'})){put('service',{...j,status:'In progress'});__app.refresh()}});
window.openReport=n=>{const l=REPORTS.filter(r=>r[1].includes(me().role));rsel=Math.max(0,l.findIndex(r=>r[0]===n));showView('reportsView')};

function reportsRender(){const el=$('#reportsView');if(!el||!me().name)return;const list=REPORTS.filter(r=>r[1].includes(me().role));if(!list.length){el.innerHTML='<p>No reports for your role.</p>';return}
 rsel=Math.min(rsel,list.length-1);const rows=list[rsel][2](),cols=rows[0]?Object.keys(rows[0]).map(k=>cc(k,r=>r[k],{num:typeof rows[0][k]==='number'})):[cc('Result',()=>'No data for this period')];
 const [f,t]=rng();el.innerHTML=`<div class="module-toolbar"><div><h2>Reports</h2><p>Choose a report, set dates, filter and export to CSV (opens in Excel).</p></div><span class="rfilters"><select id="rSel">${list.map((r,i)=>`<option value="${i}" ${i===rsel?'selected':''}>${r[0]}</option>`).join('')}</select> From <input type="date" id="rFrom" value="${f}"> To <input type="date" id="rTo" value="${t}"></span></div>${chartPanel(rows)}<div class="erp-panel">${gridHTML('rep-'+list[rsel][0],rows,cols)}</div>`}
document.addEventListener('change',e=>{if(e.target.id==='rSel'){rsel=+e.target.value;reportsRender();paintAll()}if(e.target.id==='rFrom'||e.target.id==='rTo'){reportsRender();paintAll()}});
/* Sidebar groups */
const side=$('.erp-sidebar'),foot=side.querySelector('.sidebar-foot'),cap=(t)=>{const c=document.createElement('div');c.className='sidebar-caption';c.textContent=t;return c};
section('reportsView','managerView','▥','Reports');
const people=cap('PEOPLE & MANAGEMENT');[...side.querySelectorAll('.sidebar-caption')].pop().before(people);
['managerView','reportsView','hrView','payrollView','leaveView','mypayView'].reverse().forEach(v=>people.after(side.querySelector(`[data-view=${v}]`)));
const shut=new Set(JSON.parse(localStorage.getItem('clyntec_nav_closed')||'[]')),links=c=>{const a=[];let n=c.nextElementSibling;while(n&&!n.matches('.sidebar-caption,.sidebar-foot')){a.push(n);n=n.nextElementSibling}return a};
side.querySelectorAll('.sidebar-caption').forEach(c=>{c.dataset.t=c.textContent;c.tabIndex=0});
function paintNav(act){side.querySelectorAll('.sidebar-caption').forEach(c=>{const k=c.dataset.t,ls=links(c);if(ls.some(l=>l.dataset.view===act))shut.delete(k);c.textContent=(shut.has(k)?'+  ':'−  ')+k;ls.forEach(l=>l.classList.toggle('cat-hide',shut.has(k)))})}
side.addEventListener('click',e=>{const c=e.target.closest('.sidebar-caption');if(!c)return;const k=c.dataset.t;shut.has(k)?shut.delete(k):shut.add(k);localStorage.setItem('clyntec_nav_closed',JSON.stringify([...shut]));paintNav($('.tool-view.active')?.id)});
/* Notification archive */
let arch=false;const live=()=>mine().filter(x=>!x.arch?.includes(me().name)),old=()=>mine().filter(x=>x.arch?.includes(me().name)),mark=x=>{x.arch=[...(x.arch||[]),me().name]};
function tray_(){mine().filter(x=>!x.arch?.includes(me().name)&&x.read.includes(me().name)&&Date.now()-new Date(x.at)>12096e5).forEach(mark);
 const l=(arch?old():live()).slice(0,arch?60:20);
 tray.innerHTML=`<h2>${arch?'Archive':'Notifications'}</h2>${l.map(x=>`<button type="button" class="note ${x.read.includes(me().name)?'':'new'}" data-v="${x.view}">${E(x.text)}<small>${new Date(x.at).toLocaleString('en-KE')}</small></button>`).join('')||'<p>Nothing here.</p>'}<menu><button type="button" class="secondary-action" data-x="mode">${arch?'Back':'Archive ('+old().length+')'}</button>${arch&&old().length?'<button type="button" class="secondary-action" data-x="clear">Clear archive</button>':''}${!arch&&live().length?'<button type="button" class="secondary-action" data-x="arch">Archive all</button>':''}<button type="button" class="primary-action" data-x="close">Close</button></menu>`;
 unread().forEach(x=>x.read.push(me().name));saveDB();ring()}
bell.onclick=()=>{arch=false;tray_();tray.showModal()};
tray.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset.x;if(x==='mode'){arch=!arch;return tray_()}if(x==='arch'){live().forEach(mark);saveDB();return tray_()}if(x==='clear'){if(await ask('Permanently clear your archived notifications?',{danger:1,ok:'Clear archive'})){old().forEach(n=>n.gone=[...(n.gone||[]),me().name]);saveDB()}return tray_()}tray.close();if(b.dataset.v)showView(b.dataset.v)};

let purged=false;const purge=()=>{if(purged||!is('Admin'))return;purged=true;const keep=col('notes').filter(x=>Date.now()-new Date(x.at)<5184e6);if(keep.length!==col('notes').length){erpDB.notes=keep;saveDB()}};
const base=window.showView;window.showView=id=>{purge();remind();render();hrRender();salesRender();gridRender();labelise();base(id);paintNav(id);ring()};
})();

/* ERP-LOGIN: device-level sign-in and roles (not server security) */
(function(){
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const UK='clyntec_erp_users_v1',SK='clyntec_erp_session';
const COMMON=['dashboardView','leaveView','mypayView'];
const ROLES={Admin:Object.keys(viewTitles),
 Manager:Object.keys(viewTitles).filter(v=>v!=='payrollView'),
 HR:[...COMMON,'reportsView','hrView','payrollView','customersView'],
 Coordinator:[...COMMON,'reportsView','customersView','serviceView','worksheetView','spareView'],
 Technician:[...COMMON,'serviceView','worksheetView','spareView','filesView'],
 Sales:[...COMMON,'leadsView','kpiView','marketingView','customersView','quotationView','catalogueView'],
 SalesManager:[...COMMON,'reportsView','leadsView','kpiView','marketingView','customersView','quotationView','catalogueView'],
 Accounts:[...COMMON,'reportsView','payrollView','customersView','quotationView','suppliersView','expensesView','filesView'],
 Stores:[...COMMON,'reportsView','itemsView','suppliersView','spareView','filesView']};
let users=[],me=null;try{users=JSON.parse(localStorage.getItem(UK))||[]}catch(e){}
const saveUsers=()=>localStorage.setItem(UK,JSON.stringify(users));
const hash=async(p,salt)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+p)))).map(b=>b.toString(16).padStart(2,'0')).join('');
async function makeUser(name,pass,role){const salt=String(crypto.getRandomValues(new Uint32Array(1))[0]);return {name,role,salt,hash:await hash(pass,salt)}}
const isAdmin=()=>me?.role==='Admin';
const gate=document.createElement('div');gate.className='login-gate';document.body.append(gate);document.body.classList.add('locked');

function showLogin(){const first=!users.length;
 gate.innerHTML=`<div class="login-card"><aside><h1>Clyntec Business Studio</h1><p>Jobs, customers, stock and invoices in one place.</p><small>Reliable · Scalable · Secure</small></aside><form><img src="logo.webp" alt="Clyntec"><h2>${first?'Create the administrator account':'Welcome back'}</h2><label>Username<input name="u" required autocomplete="username"></label><label>Password<input name="p" type="password" required ${first?'minlength="8"':''}></label><label class="show"><input type="checkbox"> Show password</label><p role="alert"></p><button class="primary-action">${first?'Create account':'Sign in'}</button>${first?'':'<small>Forgot your password? Ask your administrator.</small>'}</form></div>`;
 gate.querySelector('.show input').onchange=e=>gate.querySelector('[name=p]').type=e.target.checked?'text':'password';
 gate.querySelector('form').onsubmit=async e=>{e.preventDefault();const u=e.target.u.value.trim(),p=e.target.p.value,msg=gate.querySelector('p');
  if(!crypto.subtle)return msg.textContent='Open the site over https to sign in.';
  if(first){users=[await makeUser(u,p,'Admin')];saveUsers()}
  const user=users.find(x=>x.name.toLowerCase()===u.toLowerCase());
  if(!user||await hash(p,user.salt)!==user.hash)return msg.textContent='Username or password is incorrect.';
  sessionStorage.setItem(SK,user.name);enter(user)}}

const baseShow=window.showView;
window.showView=id=>{if(!me||!ROLES[me.role].includes(id))return;baseShow(id);const f=$('#quoteFrame');if(id==='quotationView'&&!f.getAttribute('src'))f.src='quote.html?admin='+(isAdmin()?1:0)+'&user='+encodeURIComponent(me.name)};
const guard=(name,message)=>{const base=window[name];window[name]=(...a)=>{if(isAdmin())return base(...a);alert(message)}};
guard('deleteLead','Only an administrator can delete records.');
const baseDel=window.deleteRecord;window.deleteRecord=(t,id)=>{if(isAdmin()||(t==='customers'&&['Manager','SalesManager'].includes(me.role)))return baseDel(t,id);alert('Only an administrator or manager can delete saved customers.')};
['backupAllData','restoreAllData'].forEach(n=>guard(n,'Only an administrator can back up or restore data.'));

function enter(user){me=user;gate.hidden=true;document.body.classList.remove('locked');
 document.body.classList.toggle('not-admin',!isAdmin());document.body.classList.toggle('can-del',['Admin','Manager','SalesManager'].includes(me.role));
 const ok=ROLES[me.role];
 all('.side-link[data-view]').forEach(b=>b.hidden=!ok.includes(b.dataset.view));
 all('[onclick*="showView("]').forEach(b=>b.hidden=!ok.includes(b.getAttribute('onclick').match(/'(\w+)'/)[1]));
 all('.sidebar-caption').forEach(c=>{let n=c.nextElementSibling,show=false;while(n?.matches('.side-link')){show=show||!n.hidden;n=n.nextElementSibling}c.hidden=!show});
 $('#quoteFrame').src='quote.html?admin='+(isAdmin()?1:0)+'&user='+encodeURIComponent(me.name);
 $('.system-status').textContent=me.name+' · '+me.role;showView('dashboardView')}

const add=(text,fn)=>{const b=document.createElement('button');b.type='button';b.className='topbar-btn';b.textContent=text;b.onclick=fn;$('.topbar-right').append(b);return b};
const dlg=document.createElement('dialog');dlg.className='record-form';document.body.append(dlg);
function manage(){
 dlg.innerHTML=`<h2>Users</h2>${users.map((u,i)=>`<div class="doc-row"><span><b>${safeText(u.name)}</b> ${u.role}</span><span><button type="button" data-pw="${i}">Change password</button>${u.name===me.name?' <small>You</small>':`<button type="button" data-i="${i}">Remove</button>`}</span></div>`).join('')}<form><h3>Add a user</h3><div class="form-grid"><label>Username<input name="u" required></label><label>Password (8+ characters)<input name="p" type="password" minlength="8" required autocomplete="new-password"></label><label>Role<select name="r">${Object.keys(ROLES).map(r=>`<option>${r}</option>`).join('')}</select></label></div><menu><button type="button" class="secondary-action">Close</button><button class="primary-action">Save user</button></menu></form>`;
 dlg.querySelector('.secondary-action').onclick=()=>dlg.close();
 all('[data-pw]').forEach(b=>b.onclick=()=>changePassword(users[b.dataset.pw]));
 all('[data-i]').forEach(b=>b.onclick=()=>{if(confirm('Remove this user?')){users.splice(b.dataset.i,1);saveUsers();manage()}});
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target,u=f.u.value.trim();if(!u)return;
  if(u.toLowerCase()===me.name.toLowerCase()&&f.r.value!=='Admin')return alert('You cannot remove your own admin role.');
  if(users.some(x=>x.name.toLowerCase()===u.toLowerCase()))return alert('That user exists. Use Change password.');
  const made=await makeUser(u,f.p.value,f.r.value),i=users.findIndex(x=>x.name.toLowerCase()===u.toLowerCase());
  if(i<0)users.push(made);else users[i]=made;saveUsers();manage()};
 if(!dlg.open)dlg.showModal()}
function changePassword(user){
 dlg.innerHTML=`<form><h2>Change password: ${safeText(user.name)}</h2><div class="form-grid"><label>New password (8+ characters)<input name="p" type="password" minlength="8" required autocomplete="new-password"></label><label>Repeat it<input name="p2" type="password" required autocomplete="new-password"></label></div><menu><button type="button" class="secondary-action">Back</button><button class="primary-action">Change password</button></menu></form>`;
 dlg.querySelector('.secondary-action').onclick=manage;
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.p.value!==f.p2.value)return alert('The passwords do not match.');
  Object.assign(user,await makeUser(user.name,f.p.value,user.role));saveUsers();manage();alert('Password changed for '+user.name)}}
add('Users',()=>window.__manageUsers?window.__manageUsers():manage()).classList.add('admin-only');
add('Sign out',()=>{sessionStorage.removeItem(SK);Promise.resolve(window.__signOut&&window.__signOut()).finally(()=>location.reload())});

/* Approvals */
const load=()=>{try{return JSON.parse(localStorage.getItem('clyntec:docs'))||[]}catch(e){return []}};
const box=document.createElement('dialog');box.className='record-form';document.body.append(box);
const waiting=()=>load().filter(d=>d.req?.to===me?.name&&d.req.status==='pending');
const badge=add('Approvals',()=>{approvals();box.showModal()});
const count=()=>{const n=me?waiting().length:0;if(n&&badge.dataset.n!=n){badge.classList.add('due')}else if(!n)badge.classList.remove('due');badge.dataset.n=n;badge.textContent='Approvals'+(n?' ('+n+')':'')};
function approvals(){const list=load().filter(d=>d.req&&(d.req.to===me.name||d.req.from===me.name));
 box.innerHTML='<h2>Approvals</h2>'+(list.map(d=>{const sub=d.items.reduce((a,i)=>a+i.q*i.p,0),net=sub*(1-(d.disc||0)/100),mine=d.req.to===me.name&&d.req.status==='pending';
  return `<div class="doc-row"><span><b>${safeText(d.number)}</b> ${safeText(d.client.name)}<br>${fmtKES(net*(d.vat?1.16:1))}<br><small>${safeText(d.req.from)} to ${safeText(d.req.to)}: ${safeText(d.req.status)} ${safeText(d.req.reason||'')}</small><br><small>${d.items.map(i=>safeText(i.d||'Item')+' × '+safeText(i.q)+' at '+fmtKES(i.p)).join('<br>')}</small></span>${mine?`<span><button type="button" data-ok="${safeText(d.id)}">Approve</button><button type="button" data-no="${safeText(d.id)}">Reject</button></span>`:''}</div>`}).join('')||'<p>Nothing to approve.</p>')+'<menu><button type="button" class="secondary-action">Close</button></menu>'}
box.onclick=async e=>{if(e.target.matches('.secondary-action'))return box.close();const {ok,no}=e.target.dataset;if(!ok&&!no)return;
 const docs=load(),d=docs.find(x=>x.id===(ok||no));if(!d?.req||d.req.to!==me.name)return approvals();
 if(no){const why=await askText('Reason for rejecting:');if(why===null)return;d.req.status='Rejected';d.req.reason=why}
 else{if(!await ask('Approve '+d.number+'?',{ok:'Approve'}))return;d.req.status='Approved';d.approval={name:me.name,title:me.role,at:new Date().toISOString(),req:true}}
 d.saved=Date.now();localStorage.setItem('clyntec:docs',JSON.stringify(docs));$('#quoteFrame').contentWindow.postMessage('docs','*');approvals();count()};
addEventListener('storage',count);setInterval(count,3000);

window.__gate=gate;
window.__app={get db(){return erpDB},set db(v){erpDB=v},get leads(){return leads},setLeads(a){leads=a},refresh(){const v=document.querySelector('.tool-view.active')?.id;if(v&&me)showView(v)}};
window.__start=()=>{users=JSON.parse(localStorage.getItem(UK)||'[]');const current=users.find(u=>u.name===sessionStorage.getItem(SK));if(current)enter(current)};
window.__loader=(m,err)=>{gate.hidden=false;gate.innerHTML=`<div class="loader ${err?'err':''}"><img src="logo.webp" alt="Clyntec">${err?'':'<div class="spin"></div>'}<p>${m}</p>${err?'<button type="button" class="primary-action" onclick="location.reload()">Try again</button>':''}</div>`};window.__loader('Starting Clyntec Business Studio...');if(location.protocol==='file:')window.__loader('This version cannot be opened by double-clicking the file. Open it from its web address.',true);setTimeout(()=>{if(!window.__cloudReady)window.__loader('This is taking longer than usual. Check your internet connection and try again.',true)},15000);
})();
