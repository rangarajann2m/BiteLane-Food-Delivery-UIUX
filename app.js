'use strict';
const $=id=>document.getElementById(id);
const paths={
 logo:'<path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18M18 3c-3 3-4 7-4 11h4m0-11v18"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 heart:'<path d="M20.8 8.6c0 4.5-8.8 10.4-8.8 10.4S3.2 13.1 3.2 8.6a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3z"/>',
 home:'<path d="m3 10 9-7 9 7v10H15v-6H9v6H3z"/>',
 bag:'<path d="M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3"/>',
 receipt:'<path d="M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM8 9h8M8 13h6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 star:'<path d="m12 2 3 6.3 7 .9-5 5 1.2 7L12 18l-6.2 3.2 1.2-7-5-5 7-.9z"/>',
 back:'<path d="M20 12H4m0 0 7-7m-7 7 7 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 burger:'<path d="M3 11c0-4 4-7 9-7s9 3 9 7H3zM3 14l4 2 5-2 5 2 4-2M4 18h16c0 2-2 3-4 3H8c-2 0-4-1-4-3zM8 8h.1M12 7h.1M16 8h.1"/>',
 pizza:'<path d="M3 6c6-4 12-4 18 0L12 22 3 6zM4 8c5-3 11-3 16 0"/><circle cx="10" cy="11" r="1.4"/><circle cx="14" cy="15" r="1.3"/>',
 bowl:'<path d="M3 12h18c0 5-4 9-9 9s-9-4-9-9zM6 9c-2-2 2-3 1-5m5 5c-2-2 2-3 1-5m5 5c-2-2 2-3 1-5"/>',
 leaf:'<path d="M20 3C9 3 4 8 5 15c1 6 11 7 15-12zM3 21c3-6 7-10 13-14"/>',
 bike:'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="m5 17 5-8 4 8H5m9 0 4-10h-4M8 9h4"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
 check:'<path d="m4 12 5 5L20 6"/>',store:'<path d="M3 9l2-6h14l2 6M4 10v11h16V10M2 9c0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0M9 21v-7h6v7"/>',
 filter:'<path d="M4 7h16M7 12h10m-7 5h4"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
function icon(n){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n]||''}</svg>`}
const restaurants=[
 {id:'green',name:'Green Bowl Kitchen',type:'Healthy • Bowls',rating:'4.8',eta:'20–30',photo:'bowl',cats:['Healthy','Bowls'],tag:'Fresh favourites',items:[
  {id:'b1',name:'Harvest Power Bowl',price:249,photo:'bowl',desc:'Roasted vegetables, greens, corn and house dressing.'},
  {id:'b2',name:'Garden Crunch Salad',price:189,photo:'salad',desc:'Seasonal greens, avocado and lemon dressing.'}]},
 {id:'stack',name:'The Burger Stack',type:'Burgers • American',rating:'4.7',eta:'25–35',photo:'burger',cats:['Burgers'],tag:'Popular',items:[
  {id:'s1',name:'Classic House Burger',price:229,photo:'burger',desc:'Toasted bun, crisp lettuce, cheese and house sauce.'},
  {id:'s2',name:'Double Stack Burger',price:319,photo:'burger',desc:'Double patty, melted cheese and caramelized onions.'}]},
 {id:'slice',name:'Slice Society',type:'Pizza • Italian',rating:'4.6',eta:'30–40',photo:'pizza',cats:['Pizza'],tag:'Wood fired',items:[
  {id:'p1',name:'Garden Margherita',price:299,photo:'pizza',desc:'Tomato, mozzarella, basil and a crisp crust.'},
  {id:'p2',name:'Chef’s Veg Pizza',price:349,photo:'pizza',desc:'Roasted vegetables and mozzarella on a thin base.'}]},
 {id:'spice',name:'Spice Route',type:'Indian • Grill',rating:'4.8',eta:'25–35',photo:'indian',cats:['Indian'],tag:'Local favourite',items:[
  {id:'i1',name:'Paneer Tikka Platter',price:259,photo:'indian',desc:'Chargrilled paneer, peppers and mint chutney.'},
  {id:'i2',name:'Tandoori Paneer Bowl',price:279,photo:'indian',desc:'Spiced paneer with rice and grilled vegetables.'}]},
 {id:'noodle',name:'Noodle House',type:'Asian • Noodles',rating:'4.5',eta:'20–30',photo:'ramen',cats:['Bowls'],tag:'Chef’s pick',items:[
  {id:'n1',name:'Signature Ramen',price:269,photo:'ramen',desc:'Noodles in savoury broth with seasonal toppings.'}]},
 {id:'sweet',name:'Sweet Corner',type:'Desserts • Café',rating:'4.7',eta:'15–25',photo:'dessert',cats:['Desserts'],tag:'Sweet treats',items:[
  {id:'d1',name:'Berry Cheesecake',price:179,photo:'dessert',desc:'Creamy cheesecake with fresh berries.'},
  {id:'d2',name:'Café Coffee',price:119,photo:'coffee',desc:'A smooth freshly brewed coffee.'}]}
];
const cats=[['Burgers','burger','#f7d3a1'],['Pizza','pizza','#f5c0aa'],['Indian','bowl','#f5d79a'],['Healthy','leaf','#cfe2b7'],['Bowls','bowl','#e6c8ad'],['Desserts','spark','#e9c8c1']];
const steps=[
 ['home','Discover','Browse nearby kitchens'],['menu','Restaurant menu','Choose and customize'],['cart','Food bag','Review quantities'],['checkout','Checkout','Address and payment'],['tracking','Order tracking','Follow the delivery']
];
const fresh=()=>({screen:'home',restaurant:'green',cart:{},favorites:[],address:'Home',addresses:{Home:'12, Lake View Road, Chennai',Work:'Tech Park, Chennai'},payment:'Cash on delivery',promo:false,order:null,category:'All',query:'',sheet:null,item:null,qty:1,notes:'',filterFav:false});
let state=fresh(),toastTimer,trackingTimer;
function itemById(id){for(let r of restaurants){let item=r.items.find(x=>x.id===id);if(item)return {...item,restaurant:r.id}}}
function restaurant(id){return restaurants.find(r=>r.id===id)||restaurants[0]}
function allCart(){return Object.entries(state.cart).map(([key,q])=>{let [id,...n]=key.split('|');return {...itemById(id),key,qty:q.qty,note:q.note||''}}).filter(x=>x.id&&x.qty>0)}
function totals(){let sub=allCart().reduce((s,i)=>s+i.price*i.qty,0),fee=sub?(sub>=499?0:29):0,discount=state.promo?Math.round(sub*.1):0;return {sub,fee,discount,total:sub+fee-discount}}
function count(){return allCart().reduce((s,i)=>s+i.qty,0)}
function money(n){return '₹'+n.toLocaleString('en-IN')}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function save(){try{localStorage.setItem('bitelane-demo',JSON.stringify({cart:state.cart,favorites:state.favorites,address:state.address,addresses:state.addresses,promo:state.promo,order:state.order,payment:state.payment}))}catch(e){}}
try{let s=JSON.parse(localStorage.getItem('bitelane-demo')||'null');if(s)Object.assign(state,s)}catch(e){}
function toast(msg){let old=$('toast');if(old)old.remove();let el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');el.textContent=msg;$('app').append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2300)}
function btn(action,label,cls='primary',extra=''){return `<button class="${cls}" data-action="${action}" ${extra}>${label}</button>`}
function topTitle(title,back='home'){return `<div class="page-head">${btn('go',icon('back'),'icon-btn',`data-screen="${back}" aria-label="Go back"`)}<h2>${title}</h2></div>`}
function nav(){
 let active=state.screen==='menu'?'home':state.screen==='checkout'?'cart':state.screen==='tracking'?'orders':state.screen;
 return `<nav class="bottom-nav" aria-label="App navigation">${[['home','home','Home'],['search','search','Search'],['cart','bag','Bag'],['orders','receipt','Orders']].map(([s,i,t])=>`<button class="nav-btn ${active===s?'active':''}" data-action="go" data-screen="${s}">${icon(i)}${t}${s==='cart'&&count()?'<span class="badge">'+count()+'</span>':''}</button>`).join('')}</nav>`;
}
function locationBtn(){return `<button class="location" data-action="address">${icon('pin')}<span><small>Deliver to</small><b>${esc(state.address)} ${icon('down')}</b></span></button>`}
function restaurantCard(r){return `<article class="restaurant"><button class="restaurant-open" data-action="menu" data-id="${r.id}"><div class="cover"><img src="assets/${r.photo}.jpg" alt="${esc(r.type)} food"><span class="eta">${icon('clock')} ${r.eta} min</span></div><div class="restaurant-info"><div class="restaurant-title"><b>${r.name}</b><span class="rating">${icon('star')} ${r.rating}</span></div><p>${r.type} · Free to browse</p></div></button><button class="fav ${state.favorites.includes(r.id)?'on':''}" data-action="favorite" data-id="${r.id}" aria-label="Toggle ${r.name} favorite">${icon('heart')}</button></article>`}
function home(){
 let list=restaurants.filter(r=>state.category==='All'||r.cats.includes(state.category));
 return `<div class="app-top">${locationBtn()}<button class="icon-btn" data-action="favorites" aria-label="Favorites">${icon('heart')}</button></div>
 <button class="search-box" data-action="go" data-screen="search">${icon('search')} Search dishes or restaurants</button>
 <section class="hero-promo"><img class="promo-image" src="assets/bowl.jpg" alt=""><span class="promo-tag">Lunch special</span><h2>Lunch, sorted.</h2><p>Fresh bowls from ₹189</p><button class="promo-btn" data-action="menu" data-id="green">Explore menu →</button></section>
 <div class="section-label"><h2>What are you craving?</h2></div>
 <div class="categories">${cats.slice(0,4).map(([n,i,c])=>`<button class="category ${state.category===n?'active':''}" data-action="category" data-id="${n}"><span class="cat-icon" style="--c:${c}">${icon(i)}</span>${n}</button>`).join('')}</div>
 <div class="section-label"><h2>${state.category==='All'?'Popular near you':state.category}</h2><button class="text-btn" data-action="all">${state.category==='All'?'See all':'Clear'}</button></div>
 ${list.map(restaurantCard).join('')}`;
}
function searchResults(){
 let q=state.query.toLowerCase().trim(),list=restaurants.filter(r=>(!state.filterFav||state.favorites.includes(r.id))&&(state.category==='All'||r.cats.includes(state.category))&&(!q||[r.name,r.type,...r.items.map(x=>x.name)].join(' ').toLowerCase().includes(q)));
 return list.length?list.map(restaurantCard).join(''):empty('search','No matches','Try a different dish or category.');
}
function searchPage(){return `${topTitle(state.filterFav?'Your favorites':'Find a meal')}
 <label class="search-box">${icon('search')}<input id="query" type="search" placeholder="Search dishes or restaurants" value="${esc(state.query)}"></label>
 <div class="section-label"><h3>Categories</h3></div><div class="categories">${[['All','filter','#f2dfc8'],...cats].map(([n,i,c])=>`<button class="category ${state.category===n?'active':''}" data-action="category" data-id="${n}"><span class="cat-icon" style="--c:${c}">${icon(i)}</span>${n}</button>`).join('')}</div>
 <div id="searchResults">${searchResults()}</div>`;
}
function empty(ic,title,desc){return `<div class="empty-state">${icon(ic)}<h3>${title}</h3><p>${desc}</p><button class="secondary" data-action="go" data-screen="home">Browse kitchens</button></div>`}
function menu(){
 let r=restaurant(state.restaurant);
 return `${topTitle('Restaurant menu')}<div class="restaurant-hero"><img src="assets/${r.photo}.jpg" alt="${r.type}"></div>
 <div class="menu-summary"><div class="restaurant-title"><h2>${r.name}</h2><span class="rating">${icon('star')} ${r.rating}</span></div><p class="muted">${r.type} · ${r.eta} min</p></div>
 <div class="section-label"><h3>Recommended</h3></div>
 ${r.items.map(i=>`<article class="menu-item"><div class="item-copy"><b>${i.name}</b><p>${i.desc}</p><span class="price">${money(i.price)}</span></div><div class="menu-photo"><img src="assets/${i.photo}.jpg" alt=""><button class="add" data-action="item" data-id="${i.id}">+ Add</button></div></article>`).join('')}`;
}
function bill(){let t=totals();return `<div class="bill"><h3>Bill summary</h3><div class="bill-line"><span>Food subtotal</span><b>${money(t.sub)}</b></div><div class="bill-line"><span>Delivery fee</span><b>${t.fee?money(t.fee):'Free'}</b></div>${t.discount?`<div class="bill-line"><span>BITE10 discount</span><b>−${money(t.discount)}</b></div>`:''}<div class="bill-line total"><span>Payable total</span><span>${money(t.total)}</span></div></div>`}
function qtyControl(key,q){return `<span class="qty"><button data-action="minus" data-key="${esc(key)}" aria-label="Decrease quantity">−</button><b>${q}</b><button data-action="plus" data-key="${esc(key)}" aria-label="Increase quantity">+</button></span>`}
function cart(){
 let items=allCart();
 if(!items.length)return `${topTitle('Your food bag')}${empty('bag','Your bag is empty','Add a dish to get started.')}`;
 return `${topTitle('Your food bag')}<p class="muted">${count()} items in your bag</p>
 ${items.map(i=>`<div class="cart-row"><img src="assets/${i.photo}.jpg" alt=""><div class="item-copy"><b>${i.name}</b><div class="muted">${restaurant(i.restaurant).name}</div>${i.note?`<div class="muted">${esc(i.note)}</div>`:''}<span class="price">${money(i.price*i.qty)}</span></div>${qtyControl(i.key,i.qty)}</div>`).join('')}
 <form id="promoForm" class="promo-input"><input id="promoCode" placeholder="Promo code" aria-label="Promo code" ${state.promo?'value="BITE10"':''}><button class="secondary" type="submit">Apply</button></form>
 <div class="muted">Try BITE10 for 10% off.</div>${bill()}`;
}
function checkout(){
 return `${topTitle('Checkout','cart')}<div class="info-box"><div class="section-label"><h3>Delivery address</h3><button class="text-btn" data-action="address">Change</button></div><b>${esc(state.address)}</b><p class="muted">${esc(state.addresses[state.address]||'')}</p></div>
 <div class="info-box"><h3>Payment method</h3>${['Cash on delivery','UPI (demo)'].map(p=>`<label class="radio-line"><input type="radio" name="payment" value="${p}" ${state.payment===p?'checked':''}> ${p}</label>`).join('')}</div>
 <div class="info-box"><h3>Delivery estimate</h3><p class="muted">${icon('clock')} 25–40 min</p></div>${bill()}<p class="muted">Prototype checkout. No real payment is collected.</p>`;
}
const statusNames=['Order confirmed','Preparing your food','Out for delivery','Delivered'];
function tracking(){
 let o=state.order;if(!o)return `${topTitle('Order tracking')}${empty('bike','No active order','Place a demo order from your food bag.')}`;
 return `${topTitle('Order tracking','orders')}<div class="info-box"><div class="eyebrow" style="font-size:10px;letter-spacing:1px;color:#a63b29;font-weight:800">DEMO ORDER #${esc(o.id)}</div><h3 style="font-size:21px;margin-top:5px">${statusNames[o.step]}</h3><p class="muted">${o.step===3?'Enjoy your meal!':'Estimated delivery 25–40 min'}</p></div>
 <div class="map-art" aria-label="Illustrative delivery route"><svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice"><rect width="320" height="140" fill="#f3dfc8"/><g fill="#dfc4a8"><rect x="8" y="10" width="58" height="32" rx="5"/><rect x="88" y="4" width="65" height="35" rx="5"/><rect x="182" y="4" width="53" height="40" rx="5"/><rect x="256" y="8" width="60" height="35" rx="5"/><rect x="6" y="70" width="52" height="52" rx="5"/><rect x="94" y="71" width="57" height="53" rx="5"/><rect x="183" y="74" width="51" height="48" rx="5"/><rect x="260" y="77" width="55" height="48" rx="5"/></g><path d="M0 56h77v49h91V57h105v83" fill="none" stroke="#fff5e7" stroke-width="15" stroke-linejoin="round"/><path d="M20 56h57v49h91V57h105v65" fill="none" stroke="#e44832" stroke-width="4" stroke-linejoin="round" stroke-dasharray="6 5"/><circle cx="20" cy="56" r="9" fill="#e44832"/><circle cx="273" cy="122" r="9" fill="#2b201d"/><circle cx="${[20,77,168,273][o.step]}" cy="${[56,105,57,122][o.step]}" r="12" fill="#e44832" stroke="white" stroke-width="3"/></svg></div>
 <ol class="track-list">${statusNames.map((s,i)=>`<li class="${i<=o.step?'done':''}">${s}</li>`).join('')}</ol>
 <div class="info-box"><h3>Delivering to ${esc(o.address)}</h3><p class="muted">${esc(o.location)}</p><div class="bill-line"><span>Order total</span><b>${money(o.total)}</b></div></div>
 ${o.step<3?btn('advance','Advance demo status','secondary','style="width:100%"'):''}`;
}
function orders(){
 return `${topTitle('Your orders')}${state.order?`<div class="info-box"><h3>Order #${esc(state.order.id)}</h3><p class="muted">${statusNames[state.order.step]} · ${money(state.order.total)}</p>${btn('go','View tracking','secondary','data-screen="tracking"')}</div>` :empty('receipt','No orders yet','Your demo order will appear here.')}`;
}
function render(){
 let content=({home,search:searchPage,menu,cart,checkout,tracking,orders}[state.screen]||home)();
 let action=state.screen==='cart'&&count()?btn('go','Continue to checkout · '+money(totals().total),'primary','data-screen="checkout"'):state.screen==='checkout'?btn('place','Place demo order · '+money(totals().total)):'';
 $('app').innerHTML=`<div class="scroll" id="scroll">${content}</div>${action?`<div class="sticky-action">${action}</div>`:''}${nav()}`;
 if(state.screen==='search')$('query').addEventListener('input',e=>{state.query=e.target.value;$('searchResults').innerHTML=searchResults()});
 if($('promoForm'))$('promoForm').onsubmit=e=>{e.preventDefault();let code=$('promoCode').value.trim().toUpperCase();state.promo=code==='BITE10';save();render();toast(state.promo?'Discount applied':'Code not recognized')};
 if(state.sheet)renderSheet();
 document.querySelectorAll('.flow-step').forEach(b=>b.classList.toggle('active',b.dataset.screen===state.screen));
 let idx=steps.findIndex(s=>s[0]===state.screen);$('caption').textContent=idx>=0?String(idx+1).padStart(2,'0')+' / '+steps[idx][1]:'BiteLane / '+state.screen;
}
function go(screen){
 if((screen==='checkout')&&!count())return toast('Add a meal to your bag first');
 if(screen==='tracking'&&!state.order)return toast('Place a demo order first');
 state.screen=screen;state.sheet=null;if(screen!=='search')state.filterFav=false;render();
}
function addSample(){if(!count())state.cart['b1|']={qty:1,note:''};save()}
function previewStep(screen){
 if(screen==='menu')state.restaurant='green';
 if(screen==='cart'||screen==='checkout')addSample();
 if(screen==='tracking'&&!state.order)state.order={id:'PREVIEW',step:1,total:278,address:state.address,location:state.addresses[state.address]};
 go(screen);
}
function openSheet(type,id){state.sheet=type;if(type==='item'){state.item=id;state.qty=1;state.notes=''}renderSheet()}
function renderSheet(){
 document.querySelector('.sheet-back')?.remove();let body='';
 if(state.sheet==='item'){
  let i=itemById(state.item);if(!i)return;
  body=`<div class="sheet-head"><h3>${i.name}</h3><button class="icon-btn" data-action="close" aria-label="Close">${icon('close')}</button></div>
  <div class="sheet-photo"><img src="assets/${i.photo}.jpg" alt=""></div><p class="muted">${i.desc}</p>
  <label class="field-label" for="notes">Kitchen note (optional)</label><input class="field" id="notes" maxlength="80" placeholder="e.g. Less spicy" value="${esc(state.notes)}">
  <div class="sheet-actions"><span class="qty"><button data-action="sheetMinus" aria-label="Decrease">−</button><b>${state.qty}</b><button data-action="sheetPlus" aria-label="Increase">+</button></span>
  ${btn('addItem','Add · '+money(i.price*state.qty),'primary','style="flex:1"')}</div>`;
 }else if(state.sheet==='address'){
  body=`<div class="sheet-head"><h3>Delivery address</h3><button class="icon-btn" data-action="close" aria-label="Close">${icon('close')}</button></div>
  ${Object.entries(state.addresses).map(([n,a])=>`<label class="radio-line"><input type="radio" name="addressChoice" value="${esc(n)}" ${state.address===n?'checked':''}><span><b>${esc(n)}</b><br>${esc(a)}</span></label>`).join('')}
  <label class="field-label" for="customAddress">Or enter a new address</label><input class="field" id="customAddress" maxlength="100" placeholder="Street, area, city">
  <div class="sheet-actions">${btn('saveAddress','Confirm address')}</div>`;
 }
 let el=document.createElement('div');el.className='sheet-back';el.innerHTML=`<section class="sheet" role="dialog" aria-modal="true">${body}</section>`;$('app').append(el);
}
function closeSheet(){state.sheet=null;document.querySelector('.sheet-back')?.remove()}
function changeSheetQty(delta){state.notes=$('notes')?.value||'';state.qty=Math.min(20,Math.max(1,state.qty+delta));renderSheet()}
function place(){
 if(!count())return go('cart');
 let t=totals();state.order={id:String(Date.now()).slice(-6),step:0,total:t.total,address:state.address,location:state.addresses[state.address]};
 state.cart={};state.promo=false;save();go('tracking');startTracking();
}
function advance(){if(state.order&&state.order.step<3){state.order.step++;save();if(state.screen==='tracking')render()}}
function startTracking(){clearInterval(trackingTimer);trackingTimer=setInterval(()=>{if(!state.order||state.order.step>=3){clearInterval(trackingTimer);return}advance()},20000)}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-action]');if(!b)return;let a=b.dataset.action,id=b.dataset.id;
 if(a==='go')go(b.dataset.screen);
 if(a==='menu'){state.restaurant=id;go('menu')}
 if(a==='category'){state.category=id;render()}
 if(a==='all'){state.category='All';state.query='';state.filterFav=false;go('search')}
 if(a==='favorites'){state.filterFav=true;state.category='All';state.query='';go('search')}
 if(a==='favorite'){state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();toast(state.favorites.includes(id)?'Added to favorites':'Removed from favorites')}
 if(a==='item')openSheet('item',id);
 if(a==='address')openSheet('address');
 if(a==='close')closeSheet();
 if(a==='sheetMinus')changeSheetQty(-1);
 if(a==='sheetPlus')changeSheetQty(1);
 if(a==='addItem'){
  let note=$('notes').value.trim(),key=state.item+'|'+note;
  state.cart[key]||={qty:0,note};state.cart[key].qty+=state.qty;save();closeSheet();render();toast('Added to your food bag');
 }
 if(a==='plus'||a==='minus'){let k=b.dataset.key;if(state.cart[k]){state.cart[k].qty+=a==='plus'?1:-1;if(state.cart[k].qty<=0)delete state.cart[k];save();render()}}
 if(a==='saveAddress'){
  let custom=$('customAddress').value.trim();if(custom){state.addresses.Custom=custom;state.address='Custom'}else{let choice=document.querySelector('input[name="addressChoice"]:checked');if(choice)state.address=choice.value}
  save();closeSheet();render();toast('Delivery address updated');
 }
 if(a==='place')place();
 if(a==='advance')advance();
});
document.addEventListener('change',e=>{if(e.target.name==='payment'){state.payment=e.target.value;save()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.sheet)closeSheet()});
$('flow').innerHTML=steps.map(([s,n,d],i)=>`<button class="flow-step" data-preview="${s}" data-screen="${s}"><span class="step-num">${String(i+1).padStart(2,'0')}</span><span class="step-text"><b>${n}</b><small>${d}</small></span><span class="step-arrow">→</span></button>`).join('');
$('flow').addEventListener('click',e=>{let b=e.target.closest('[data-preview]');if(b)previewStep(b.dataset.preview)});
function reset(){clearInterval(trackingTimer);state=fresh();save();render();toast('Demo reset')}
$('reset').onclick=reset;$('resetHome').onclick=e=>{e.preventDefault();state.category='All';state.query='';go('home')};
$('brandIcon').innerHTML=icon('logo');
$('statusIcons').innerHTML='<svg viewBox="0 0 48 15" fill="currentColor" aria-hidden="true"><path d="M1 12h3V9H1zm5 0h3V6H6zm5 0h3V3h-3zM17 6q5-5 10 0l-2 2q-3-3-6 0zm3 4 2 2 2-2q-2-2-4 0z"/><rect x="30" y="3" width="15" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="32" y="5" width="10" height="5" rx="1"/><path d="M46 6h2v3h-2z"/></svg>';
render();if(state.order&&state.order.step<3)startTracking();
