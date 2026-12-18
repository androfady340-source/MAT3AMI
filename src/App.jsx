import React, { useEffect, useMemo, useState } from 'react';

const products = [
 {id:1,name:'Classic Smash',category:'Burgers',price:185,tag:'BEST SELLER',desc:'Double smashed beef, American cheese, house sauce and pickles.',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=78'},
 {id:2,name:'Truffle Melt',category:'Burgers',price:245,tag:'SIGNATURE',desc:'Beef smash, melted cheese, caramelized onions and truffle sauce.',image:'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&q=78'},
 {id:3,name:'Crispy Chicken',category:'Burgers',price:175,tag:'CRUNCH TIME',desc:'Golden crispy chicken, crunchy slaw, pickles and signature mayo.',image:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&q=78'},
 {id:4,name:'Firehouse Burger',category:'Burgers',price:215,tag:'A LITTLE HEAT',desc:'Juicy beef, jalapeños, smoked sauce and melted cheddar.',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=78'},
 {id:5,name:'Hot Honey Pizza',category:'Pizza',price:220,tag:'FROM THE OVEN',desc:'Stone-baked crust, mozzarella, pepperoni and a little sweet heat.',image:'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=78'},
 {id:6,name:'Margherita',category:'Pizza',price:190,tag:'THE CLASSIC',desc:'Tomato sauce, mozzarella, basil and olive oil on a crisp crust.',image:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=78'},
 {id:7,name:'BBQ Chicken Pizza',category:'Pizza',price:235,tag:'OVEN FAVOURITE',desc:'Tender chicken, smoky BBQ, red onion and mozzarella.',image:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=78'},
 {id:8,name:'Loaded Fries',category:'Sides',price:95,tag:'THE SIDEKICK',desc:'Crispy fries, warm cheese sauce and house seasoning.',image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=78'},
 {id:9,name:'Onion Rings',category:'Sides',price:85,tag:'GOLDEN & CRISP',desc:'Golden crunchy onion rings with a signature dipping sauce.',image:'https://images.unsplash.com/photo-1639024471283-03518883512d?w=900&q=78'},
 {id:10,name:'Lemon Mint',category:'Drinks',price:65,tag:'ICE COLD',desc:'Fresh lemon, mint and ice. The perfect sidekick to your meal.',image:'https://images.unsplash.com/photo-1513558161293-cdajcf081d9b?w=900&q=78'},
 {id:11,name:'Classic Cola',category:'Drinks',price:45,tag:'COLD & FIZZY',desc:'An ice-cold classic to go with your favourite bite.',image:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=900&q=78'}
];
const clips=[
 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185835_f1253cbc-996a-490c-905d-677c6da14425.mp4',
 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185836_305ff7ff-0eaa-40a9-8ebd-80013923a8f3.mp4',
 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261212_185838_789c527a-dfa7-4c0e-b4c7-0dfcd9f9d5cc.mp4'
];
const fallbackImages = { Burgers:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85', Pizza:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85', Sides:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=85', Drinks:'https://images.unsplash.com/photo-1513558161293-cdajcf081d9b?auto=format&fit=crop&w=1000&q=85' };
function StoryVideo({src,poster}) {
 const ref=React.useRef(null);
 useEffect(()=>{
  const video=ref.current;if(!video)return;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){video.play().catch(()=>{});}else{video.pause();}
  }),{threshold:.28});
  observer.observe(video);return()=>observer.disconnect();
 },[]);
 return <video ref={ref} className="story-video" src={src} poster={poster} muted playsInline loop preload="none" />;
}
export default function App(){
 const [category,setCategory]=useState('All');const [cart,setCart]=useState({});const [bagOpen,setBagOpen]=useState(false);const [mobileOpen,setMobileOpen]=useState(false);const [search,setSearch]=useState('');
 const categories=['All','Burgers','Pizza','Sides','Drinks'];
 const shown=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(search.toLowerCase())),[category,search]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0);
 const add=id=>setCart(old=>({...old,[id]:(old[id]||0)+1}));
 const change=(id,delta)=>setCart(old=>{const next={...old,[id]:Math.max(0,(old[id]||0)+delta)};if(!next[id])delete next[id];return next;});
 const copyOrder=async()=>{const lines=products.filter(p=>cart[p.id]).map(p=>p.name+' x '+cart[p.id]+' = EGP '+p.price*cart[p.id]);const message='MAT3AMI ORDER\n'+lines.join('\n')+'\nTOTAL: EGP '+total;try{await navigator.clipboard.writeText(message);alert('Order copied. Send it to us to confirm your order.')}catch{alert(message)}};
 useEffect(()=>{document.body.style.overflow=bagOpen?'hidden':'';return()=>{document.body.style.overflow=''}},[bagOpen]);
 return <><header className="header"><a className="logo" href="#home">MAT3AMI<span>✦</span></a><button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">☰</button><nav className={mobileOpen?'nav-links open':'nav-links'}><a href="#story" onClick={()=>setMobileOpen(false)}>OUR STORY</a><a href="#menu" onClick={()=>setMobileOpen(false)}>MENU</a><a href="#about" onClick={()=>setMobileOpen(false)}>ABOUT</a></nav><button className="bag-button" onClick={()=>setBagOpen(true)}>YOUR BAG <b>{count}</b></button></header>
 <main id="home">
 <section className="hero"><div className="hero-copy"><span className="eyebrow">MAT3AMI · MADE TO CRAVE</span><h1>GOOD FOOD.<br/><em>NO SHORTCUTS.</em></h1><p>Big flavour. Fresh ingredients. Burgers and pizza worth slowing down for.</p><a className="gold-button" href="#menu">EXPLORE THE MENU <span>↗</span></a></div><div className="hero-visual"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=85" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=fallbackImages.Burgers}} alt="Fresh double cheeseburger"/><div className="round-stamp">FRESH<br/>MADE<br/>DAILY</div></div><div className="hero-bottom"><span>SMASHED FRESH · SERVED HOT</span><a href="#story">SCROLL TO DISCOVER ↓</a></div></section>
 <section className="story" id="story"><div className="story-intro"><span className="eyebrow">THE MAT3AMI WAY</span><h2>IT'S NOT JUST<br/><em>A BURGER.</em></h2><p>It's the sizzle, the melt, the crunch. Made fresh, layered with care, and served exactly how you crave it.</p></div>
 <article className="story-panel"><StoryVideo src={clips[0]} poster="https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=1200&q=80"/><div className="story-overlay"><span>01 / THE CRAFT</span><h3>SMASHED<br/>TO PERFECTION.</h3><p>Hot grill. Fresh beef. A golden, crispy edge.</p></div></article>
 <article className="story-panel reverse"><StoryVideo src={clips[1]} poster="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200&q=80"/><div className="story-overlay"><span>02 / THE FLAVOUR</span><h3>EVERY LAYER<br/>MATTERS.</h3><p>Real cheese, signature sauces, and the perfect bite.</p></div></article>
 <article className="story-panel"><StoryVideo src={clips[2]} poster="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80"/><div className="story-overlay"><span>03 / THE FINISH</span><h3>MADE FOR<br/>THE MOMENT.</h3><p>Your next favourite meal is waiting.</p><a className="gold-button" href="#menu">FIND YOUR FAVOURITE ↗</a></div></article></section>
 <section className="menu-section" id="menu"><div className="section-heading"><div><span className="eyebrow">MADE FRESH. SERVED HOT.</span><h2>MEET YOUR NEXT<br/><em>FAVOURITE BITE.</em></h2></div><p>From the first smash to the last slice.<br/>There's something with your name on it.</p></div><div className="menu-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div><input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search the menu..." aria-label="Search menu"/></div><div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}><div className="product-image"><img loading="lazy" decoding="async" src={p.image} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=fallbackImages[p.category]}} alt={p.name}/><span>{p.tag}</span><button className="add-button" onClick={()=>add(p.id)} aria-label={'Add '+p.name}>+</button></div><div className="product-info"><div><small>{p.category}</small><h3>{p.name}</h3></div><b>EGP {p.price}</b><p>{p.desc}</p></div></article>)}</div>{shown.length===0&&<p className="empty">No dishes found. Try another search.</p>}</section>
 <section className="about-section" id="about"><div className="about-image"><img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=85" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=fallbackImages.Pizza}} alt="Freshly baked pizza"/></div><div className="about-copy"><span className="eyebrow">OUR PROMISE</span><h2>GOOD FOOD.<br/><em>GOOD MOOD.</em></h2><p>We believe the best meals are simple: fresh ingredients, bold flavours, and food made with care. That's MAT3AMI.</p><a href="#menu" className="gold-button">ORDER YOUR FAVOURITE ↗</a></div></section>
 </main><footer><a className="logo" href="#home">MAT3AMI<span>✦</span></a><span>BURGERS · PIZZA · GOOD TIMES</span><a href="#home">BACK TO TOP ↑</a></footer>
 <button className="floating-bag" onClick={()=>setBagOpen(true)}>BAG <b>{count}</b></button>
 {bagOpen&&<div className="drawer-backdrop" onClick={()=>setBagOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>YOUR BAG</h2><button onClick={()=>setBagOpen(false)} aria-label="Close bag">×</button></div><div className="cart-lines">{products.filter(p=>cart[p.id]).map(p=><div className="cart-line" key={p.id}><div><b>{p.name}</b><small>EGP {p.price} each</small></div><div className="quantity"><button onClick={()=>change(p.id,-1)}>−</button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}>+</button></div><strong>EGP {p.price*cart[p.id]}</strong></div>)}{count===0&&<p className="empty-cart">Your bag is empty. Find something delicious.</p>}</div><div className="drawer-foot"><div><span>SUBTOTAL</span><b>EGP {total}</b></div><button className="gold-button checkout" disabled={!count} onClick={copyOrder}>COPY ORDER DETAILS ↗</button><small>Copy your order summary and send it to MAT3AMI to confirm. Online payment and delivery integration can be connected later.</small></div></aside></div>}
 </>;
}
