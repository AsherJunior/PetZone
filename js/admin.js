// ADMINISTRACIÓN: productos y pedidos (sin contraseña: es una demostración local)
const STATUS=["Pendiente","Pagado","Enviado","Entregado","Cancelado"];const $=s=>document.querySelector(s);
function renderProducts(){$("#p").innerHTML=`<div class="scroll"><table><tr><th>Producto</th><th>Categoría</th><th>Precio (MXN)</th><th>Existencias</th><th>Descripción</th><th></th></tr>${Store.products().map(p=>`<tr data-id="${p.id}"><td>${p.emoji} ${esc(p.name)}</td><td>${esc(p.cat)}</td><td><input type="number" min="0" step="0.01" value="${p.price}" data-f="price" aria-label="Precio"></td><td><input type="number" min="0" step="1" value="${p.stock}" data-f="stock" aria-label="Existencias"></td><td><textarea rows="2" data-f="desc" aria-label="Descripción">${esc(p.desc)}</textarea></td><td><button class="btn s g" data-save="${p.id}">Guardar</button></td></tr>`).join("")}</table></div>`}
function renderOrders(){const o=Store.orders().slice().reverse();
 $("#o").innerHTML=o.length?`<div class="scroll"><table><tr><th>Pedido</th><th>Fecha</th><th>Cliente</th><th>Productos</th><th>Total</th><th>Estado</th></tr>${o.map(x=>`<tr><td>${x.id}</td><td>${esc(x.date)}</td><td>${esc(x.customer.nombre)}<br><small>${esc(x.customer.correo)}</small></td><td>${x.items.map(i=>i.qty+" × "+esc(i.name)).join("<br>")}</td><td>${money(x.total)}</td><td><select data-st="${x.id}">${STATUS.map(s=>`<option ${s==x.status?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")}</table></div>`:'<div class="empty">Todavía no hay pedidos.</div>'}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.t){document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x==b));$("#p").hidden=b.dataset.t!="p";$("#o").hidden=b.dataset.t!="o";if(b.dataset.t=="o")renderOrders()}
 if(b.dataset.save){const tr=b.closest("tr"),ps=Store.products(),p=ps.find(x=>x.id==b.dataset.save);
  const price=parseFloat(tr.querySelector('[data-f=price]').value),stock=parseInt(tr.querySelector('[data-f=stock]').value,10),desc=tr.querySelector('[data-f=desc]').value.trim();
  if(!(price>=0)||!(stock>=0)||!desc){alert("Revisa los datos: precio y existencias deben ser números mayores o iguales a 0, y la descripción no puede quedar vacía.");return}
  Object.assign(p,{price,stock,desc});Store.saveProducts(ps);b.textContent="✓ Guardado";setTimeout(()=>b.textContent="Guardar",900)}
 if(b.id=="reset"&&confirm("Se borrarán productos modificados, pedidos y carrito. ¿Continuar?")){Store.reset();renderProducts();renderOrders()}});
document.addEventListener("change",e=>{if(e.target.dataset.st){const o=Store.orders();o.find(x=>x.id==e.target.dataset.st).status=e.target.value;Store.saveOrders(o)}});
renderProducts();
