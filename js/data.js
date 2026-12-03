// ============================================================
// DATOS DE LA TIENDA PETZONE
// Las fotos están en la carpeta assets/ y se enlazan con el campo "img".
// Si "img" está vacío ("") se muestra el emoji.
// Después de editar este archivo, entra a admin.html, pulsa
// "Restaurar datos de ejemplo" y recarga la tienda con Ctrl + F5.
// ============================================================

// Las 4 categorías (el texto de "cat" en cada producto debe ser idéntico a uno de estos)
const CATEGORIES=["Alimentación","Juguetes","Paseo","Descanso e higiene"];

// Envío: costo fijo en pesos y monto desde el cual el envío es gratis
const SHIPPING={cost:60,freeFrom:800};

// Los 12 productos (id del 1 al 12, sin repetir). featured:true = aparece en el inicio.
const DEFAULT_PRODUCTS=[
// ---------- ALIMENTACIÓN ----------
{id:1,name:"Croquetas premium para cachorro 2 kg",cat:"Alimentación",price:239,stock:20,emoji:"🥣",img:"assets/croqueta_premium_2kg.jpg",featured:true,desc:"Alimento con pollo y avena para cachorros de razas pequeñas y medianas."},
{id:2,name:"Galletas de avena para perro 250 g",cat:"Alimentación",price:69,stock:30,emoji:"🍪",img:"assets/galletas_avena.jpg",featured:false,desc:"Premios horneados sin colorantes, ideales para entrenamiento."},
{id:3,name:"Latas de pollo para gato (pack de 6)",cat:"Alimentación",price:129,stock:18,emoji:"🥫",img:"assets/pollo_gato.jpg",featured:true,desc:"Alimento húmedo en trozos suaves, con gran sabor y fácil de servir."},
// ---------- JUGUETES ----------
{id:4,name:"Rascador de cartón para gato",cat:"Juguetes",price:149,stock:15,emoji:"🐈",img:"assets/rascador.jpg",featured:true,desc:"Rascador reversible que cuida los muebles y mantiene las uñas sanas."},
{id:5,name:"Juguete masticable de nylon",cat:"Juguetes",price:89,stock:25,emoji:"🦴",img:"assets/juguete_masticable.jpg",featured:false,desc:"Hueso resistente para perros que muerden mucho."},
{id:6,name:"Caña con plumas para gato",cat:"Juguetes",price:59,stock:0,emoji:"🪶",img:"assets/cana_plumas.jpg",featured:false,desc:"Varita con plumas para jugar y ejercitar a tu gato."},
// ---------- PASEO ----------
{id:7,name:"Correa retráctil 5 m",cat:"Paseo",price:189,stock:22,emoji:"🦮",img:"assets/correa_retractil.jpg",featured:true,desc:"Correa con freno y asa antideslizante para paseos con más libertad."},
{id:8,name:"Bolsas biodegradables (120 piezas)",cat:"Paseo",price:79,stock:40,emoji:"🛍️",img:"assets/bolsas_bio.jpg",featured:false,desc:"Bolsas resistentes para recoger desechos durante el paseo."},
{id:9,name:"Chamarra impermeable talla M",cat:"Paseo",price:249,stock:12,emoji:"🧥",img:"assets/impermeable_chamarra.jpg",featured:true,desc:"Abrigo ligero con forro suave, para días de lluvia o frío."},
// ---------- DESCANSO E HIGIENE ----------
{id:10,name:"Cama ortopédica chica",cat:"Descanso e higiene",price:329,stock:10,emoji:"🛏️",img:"assets/cama_ortopedica.jpg",featured:true,desc:"Cama de espuma firme con funda lavable, para mascotas pequeñas."},
{id:11,name:"Cortauñas con protector",cat:"Descanso e higiene",price:99,stock:28,emoji:"✂️",img:"assets/cortaunas.jpg",featured:false,desc:"Cortauñas con tope de seguridad para evitar cortes profundos."},
{id:12,name:"Arena aglomerante para gato 5 kg",cat:"Descanso e higiene",price:139,stock:3,emoji:"🪣",img:"assets/arena_gatos.jpg",featured:false,desc:"Arena con poco polvo y buen control de olores."}
];
