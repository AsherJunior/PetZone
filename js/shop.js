// TIENDA: vistas, catálogo, carrito y compra
const $=s=>document.querySelector(s);let cat="Todas";
const card=p=>{const out=p.stock<=0;return`<article class="card"><div class="ph">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}">`:p.emoji}</div><span class="tag">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="row"><b>${money(p.price)}</b><small class="${out?"no":"ok"}">${out?"Agotado":"Disponibles: "+p.stock}</small></div><button class="btn" data-add="${p.id}" ${out?"disabled":""}>Agregar al carrito</button></article>`};
function renderHome(){$("#feat").innerHTML=Store.products().filter(p=>p.featured).map(card).join("");$("#free").textContent=money(SHIPPING.freeFrom)}
const filt={q:"",sort:"",avail:false};
const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function renderCatalog(){
 $("#tabs").innerHTML=["Todas",...CATEGORIES].map(c=>`<button class="${c==cat?"on":""}" data-cat="${c}">${c}</button>`).join("");
 const q=norm(filt.q.trim());
 let ps=Store.products().filter(p=>(cat=="Todas"||p.cat==cat)&&(!filt.avail||p.stock>0)&&norm(p.name+" "+p.desc+" "+p.cat).includes(q));
 if(filt.sort=="asc")ps.sort((a,b)=>a.price-b.price);
 else if(filt.sort=="desc")ps.sort((a,b)=>b.price-a.price);
 else if(filt.sort=="az")ps.sort((a,b)=>a.name.localeCompare(b.name,"es"));
 else ps.sort((a,b)=>b.featured-a.featured);
 $("#count").textContent=ps.length+(ps.length==1?" producto":" productos");
 $("#cat").innerHTML=ps.length?ps.map(card).join(""):'<div class="empty"><p>No encontramos productos con esos filtros.</p></div>'}
$("#q").addEventListener("input",e=>{filt.q=e.target.value;renderCatalog()});
$("#sort").addEventListener("change",e=>{filt.sort=e.target.value;renderCatalog()});
$("#avail").addEventListener("change",e=>{filt.avail=e.target.checked;renderCatalog()});
$("#clear").addEventListener("click",()=>{Object.assign(filt,{q:"",sort:"",avail:false});cat="Todas";$("#q").value="";$("#sort").value="";$("#avail").checked=false;renderCatalog()});
const totalsBox=t=>`<div class="totals"><div><span>Subtotal</span><span>${money(t.subtotal)}</span></div><div><span>Envío</span><span>${t.shipping?money(t.shipping):"Gratis"}</span></div><div class="t"><span>Total</span><span>${money(t.total)}</span></div></div>`;
function renderCart(){const t=Store.totals();
 if(!t.lines.length){$("#cart").innerHTML='<div class="empty"><p>Tu carrito está vacío.</p><a class="btn g" href="#catalogo">Explorar catálogo</a></div>';return}
 $("#cart").innerHTML=`<div class="scroll"><table><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>${t.lines.map(l=>`<tr><td>${l.p.emoji} ${esc(l.p.name)}</td><td>${money(l.p.price)}</td><td><span class="qty"><button data-q="${l.p.id}" data-d="-1" aria-label="Quitar uno">−</button>${l.qty}<button data-q="${l.p.id}" data-d="1" aria-label="Agregar uno">+</button></span></td><td>${money(l.sub)}</td><td><button class="btn s d" data-del="${l.p.id}">Eliminar</button></td></tr>`).join("")}</table></div>${totalsBox(t)}<p style="text-align:right"><a class="btn g" href="#compra">Continuar con la compra</a></p>`}
function renderCheckout(){const t=Store.totals();if(!t.lines.length){location.hash="carrito";return}
 $("#sum").innerHTML=`<h3>Resumen del pedido</h3>${t.lines.map(l=>`<div class="row"><span>${l.qty} × ${esc(l.p.name)}</span><span>${money(l.sub)}</span></div>`).join("")}${totalsBox(t)}`}
function updateCount(){$("#cnt").textContent=Store.totals().count}
function route(){const v=location.hash.slice(1)||"inicio";const views=[...document.querySelectorAll("[data-view]")];
 const cur=views.some(s=>s.dataset.view==v)?v:"inicio";views.forEach(s=>s.hidden=s.dataset.view!=cur);
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+cur));
 ({inicio:renderHome,catalogo:renderCatalog,carrito:renderCart,compra:renderCheckout}[cur]||(()=>{}))();updateCount();scrollTo(0,0)}
function change(id,d){const c=Store.cart(),p=Store.products().find(x=>x.id==id);if(!p)return;
 const n=(c[id]||0)+d;if(n<=0)delete c[id];else if(n>p.stock){alert("Solo hay "+p.stock+" pieza(s) disponibles de este producto.");return}else c[id]=n;
 Store.saveCart(c);updateCount()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.add){change(+b.dataset.add,1);b.textContent="✓ Agregado";setTimeout(()=>b.textContent="Agregar al carrito",900)}
 if(b.dataset.q){change(+b.dataset.q,+b.dataset.d);renderCart()}
 if(b.dataset.del){const c=Store.cart();delete c[b.dataset.del];Store.saveCart(c);renderCart();updateCount()}
 if(b.dataset.cat){cat=b.dataset.cat;renderCatalog()}});
// Validación y creación del pedido
$("#f").addEventListener("submit",e=>{e.preventDefault();const f=e.target,v=n=>f[n].value.trim();
 const rules={nombre:[v("nombre").length>=3,"Escribe tu nombre completo."],correo:[/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("correo")),"Escribe un correo válido, como nombre@correo.com."],dir:[v("dir").length>=10,"Escribe calle, número, colonia y ciudad (mínimo 10 caracteres)."],pago:[!!v("pago"),"Selecciona un método de pago."]};
 let ok=true;for(const k in rules){const bad=!rules[k][0];f[k].parentNode.querySelector(".err").textContent=bad?rules[k][1]:"";if(bad)ok=false}
 if(!ok)return;const t=Store.totals(),ps=Store.products();
 for(const l of t.lines){if(l.qty>l.p.stock){alert("Ya no hay existencias suficientes de "+l.p.name+". Ajusta tu carrito.");location.hash="carrito";return}}
 const order={id:"PZ-"+Date.now().toString().slice(-6),date:new Date().toLocaleString("es-MX"),customer:{nombre:v("nombre"),correo:v("correo"),dir:v("dir")},payment:v("pago"),items:t.lines.map(l=>({name:l.p.name,price:l.p.price,qty:l.qty})),subtotal:t.subtotal,shipping:t.shipping,total:t.total,status:"Pendiente"};
 t.lines.forEach(l=>ps.find(p=>p.id==l.p.id).stock-=l.qty);Store.saveProducts(ps);
 const o=Store.orders();o.push(order);Store.saveOrders(o);Store.saveCart({});f.reset();
 $("#conf").innerHTML=`<h2>¡Gracias por tu compra, ${esc(order.customer.nombre)}!</h2><p>Tu pedido <b>${order.id}</b> fue registrado (simulación) con estado <b>${order.status}</b>.</p><p>Enviaremos la confirmación a ${esc(order.customer.correo)} y entregaremos en: ${esc(order.customer.dir)}.</p>${order.items.map(i=>`<div class="row"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.qty*i.price)}</span></div>`).join("")}${totalsBox(order)}<p><a class="btn g" href="#catalogo">Seguir comprando</a></p>`;
 location.hash="confirmacion"});
addEventListener("hashchange",route);route();
