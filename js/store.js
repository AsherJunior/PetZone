// DATOS INICIALE// ALMACENAMIENTO (localStorage) y cálculos comunes
const money=n=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const Store={
 get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert("No se pudo guardar la información en este navegador.")}},
 products(){let p=this.get("pz_products");if(!p){p=DEFAULT_PRODUCTS;this.set("pz_products",p)}return p},
 saveProducts(p){this.set("pz_products",p)},
 orders(){return this.get("pz_orders",[])},saveOrders(o){this.set("pz_orders",o)},
 cart(){return this.get("pz_cart",{})},saveCart(c){this.set("pz_cart",c)},
 reset(){["pz_products","pz_orders","pz_cart"].forEach(k=>localStorage.removeItem(k))},
 // Devuelve líneas del carrito con datos del producto y totales
 totals(){const ps=this.products(),c=this.cart();
  const lines=Object.keys(c).map(id=>{const p=ps.find(x=>x.id==id);return p&&{p,qty:c[id],sub:p.price*c[id]}}).filter(Boolean);
  const subtotal=lines.reduce((a,l)=>a+l.sub,0);
  const shipping=!lines.length||subtotal>=SHIPPING.freeFrom?0:SHIPPING.cost;
  return{lines,subtotal,shipping,total:subtotal+shipping,count:lines.reduce((a,l)=>a+l.qty,0)}}
};
