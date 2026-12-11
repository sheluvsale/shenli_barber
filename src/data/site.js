/* =========================================================
   DATOS DEL SITIO — cambia aquí teléfonos, horarios, servicios y equipo.
   Números de WhatsApp en formato internacional, solo cifras (ej. 18099963422).
   Si un barbero no tiene número, la cita va al WhatsApp de la barbería.
   ========================================================= */

export const CONFIG = {
  shopName: "Shenli Barber Studio",
  shopPhoneDisplay: "809-996-3422",
  shopPhoneTel: "+18099963422",
  shopWhatsApp: "18099963422",           // WhatsApp de citas (bio de @shenlibarberstudio)
  city: "La Vega",
  place: "Aspen Plaza",
  address: "Av. Imbert, Aspen Plaza, 2do nivel",   // bio de @shenlibarberstudio
  // horarios: [apertura, cierre] "HH:MM"; null = cerrado. 0=Domingo … 6=Sábado
  // ⚠ PROVISIONALES: confirmar con la barbería
  hours: { 0:["09:00","14:00"], 1:null, 2:["09:00","20:00"], 3:["09:00","20:00"], 4:["09:00","20:00"], 5:["09:00","20:00"], 6:["08:00","20:00"] },
  lunch: null,                            // ej. ["13:00","14:00"]
  slotStep: 15,
  daysAhead: 21,
  barbers: [
    { id:"shenli", name:"Jose Abreu “Shenli”", tag:"Shenli", role:"Fundador · Barbero estilista", whatsapp:"", img:"/img/mid-fade.jpg" }
  ]
};

export const SERVICES = [
  {id:"fade",   name:"Skin Fade",          dur:45, desc:"Degradado a piel, transiciones limpias y line-up a navaja.", tool:"clipper", img:"/img/skin-fade.jpg"},
  {id:"taper",  name:"Taper & Textura",    dur:40, desc:"Taper bajo o medio con arriba trabajado a tijera para dar movimiento.", tool:"scissors", img:"/img/textura.jpg"},
  {id:"beard",  name:"Barba a navaja",     dur:30, desc:"Perfilado a mano alzada, toalla caliente y barba esculpida.", tool:"razor", img:"/img/fade-barba.jpg"},
  {id:"combo",  name:"Corte + Barba",      dur:70, desc:"El paquete completo Shenli: corte, barba y estilizado final.", tool:"clipper", img:"/img/fade-gorra.jpg"},
  {id:"kids",   name:"Corte de niños",     dur:35, desc:"Paciencia, buena vibra y un corte fresco para los más pequeños.", tool:"comb", img:"/img/kids-cut.jpg"},
  {id:"braids", name:"Trenzas & Diseños",  dur:60, desc:"Trenzas pegadas, diseños y detalles para un look que se nota.", tool:"comb", img:"/img/trenzas.jpg"}
];

export const LOOKS = [
  {src:"/img/skin-fade.jpg",  name:"Skin Fade",      tag:"fresh",  by:"Fade"},
  {src:"/img/fade-barba.jpg", name:"Fade + Barba",   tag:"clean",  by:"Navaja", wide:true},
  {src:"/img/textura.jpg",    name:"Taper Textura",  tag:"flow",   by:"Tijera"},
  {src:"/img/mid-fade.jpg",   name:"Mid Fade",       tag:"shenli", by:"Fade"},
  {src:"/img/kids-cut.jpg",   name:"Kids Cut",       tag:"junior", by:"Niños"},
  {src:"/img/trenzas.jpg",    name:"Trenzas",        tag:"style",  by:"Diseño"},
  {src:"/img/fade-gorra.jpg", name:"Low Fade",       tag:"RD",  by:"Fade + barba"}
];

export const TOOLS = [
  {id:"clipper", name:"Máquina", sub:"Clipper profesional", title:"La Máquina",
   text:"El corazón de cada fade. Motor potente, cuchillas ajustables y peines de 0 a 25 mm: construimos el degradado milímetro a milímetro.",
   spec:[["Uso","Fade · Taper · Buzz"],["Cuchillas","Ajustables 0,5 – 2,4 mm"],["Peines","0 → 25 mm"],["Firma","Transiciones invisibles"]]},
  {id:"razor", name:"Navaja", sub:"A mano alzada", title:"La Navaja",
   text:"Acero para contornos exactos, nuca y líneas de barba. Toalla caliente antes, loción después: el ritual de la vieja escuela.",
   spec:[["Uso","Line-up · Barba · Nuca"],["Hoja","Desechable, higiénica"],["Ritual","Toalla caliente + loción"],["Firma","Líneas de láser"]]},
  {id:"scissors", name:"Tijeras", sub:"Trabajo de arriba", title:"Las Tijeras",
   text:"Para trabajar el largo de arriba: crops, capas y textura. Técnica point-cut para un movimiento natural y un acabado ligero.",
   spec:[["Uso","Crop · Capas · Textura"],["Técnica","Point cut · Slide cut"],["Hoja","Acero japonés"],["Firma","Movimiento natural"]]},
  {id:"comb", name:"Peine", sub:"Precisión & estilo", title:"El Peine",
   text:"Secciones limpias, tensión constante y estilizado final. El peine correcto marca la diferencia entre un buen corte y uno perfecto.",
   spec:[["Uso","Secciones · Estilizado"],["Material","Carbono antiestático"],["Dientes","Finos + anchos"],["Firma","Acabado de portada"]]},
  {id:"pole", name:"Barber Pole", sub:"La insignia", title:"El Barber Pole",
   text:"El símbolo de toda barbería, en versión Shenli: verde neón, negro y amarillo. Cuando gira, la silla está lista.",
   spec:[["Origen","Tradición barbera"],["Colores Shenli","Verde · Negro · Amarillo"],["Estado","Siempre en movimiento"],["Firma","Hecho en La Vega"]]}
];

export const ICONS ={
 clipper:`<svg viewBox="0 0 100 100" fill="none"><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#4f9e1c"/><stop offset=".5" stop-color="#c8ff7a"/><stop offset="1" stop-color="#5fbf22"/></linearGradient></defs><rect x="32" y="26" width="36" height="66" rx="14" fill="#0d120b" stroke="#2f4a22"/><rect x="29" y="14" width="42" height="16" rx="4" fill="url(#cg)"/><path d="M31 14v-5M35 14v-5M39 14v-5M43 14v-5M47 14v-5M51 14v-5M55 14v-5M59 14v-5M63 14v-5M67 14v-5" stroke="#ddd" stroke-width="1.6"/><rect x="45" y="44" width="10" height="16" rx="3" fill="url(#cg)"/><circle cx="72" cy="36" r="3" fill="url(#cg)"/><text x="50" y="80" text-anchor="middle" font-family="Anton" font-size="8" fill="#8ad94a" letter-spacing="1">SB</text></svg>`,
 scissors:`<svg viewBox="0 0 100 100" fill="none"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#777"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#888"/></linearGradient></defs><path d="M50 52 L88 10 L84 8 L46 48Z" fill="url(#sg)"/><path d="M50 52 L12 10 L16 8 L54 48Z" fill="url(#sg)"/><circle cx="34" cy="74" r="13" stroke="#7CFF3A" stroke-width="5"/><circle cx="66" cy="74" r="13" stroke="#7CFF3A" stroke-width="5"/><path d="M50 52 L40 63M50 52 L60 63" stroke="url(#sg)" stroke-width="5"/><circle cx="50" cy="51" r="3.5" fill="#111" stroke="#ddd"/></svg>`,
 razor:`<svg viewBox="0 0 100 100" fill="none"><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#777"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#888"/></linearGradient></defs><path d="M18 70 Q50 64 88 78 L90 84 Q50 74 20 80Z" fill="#0d120b" stroke="#7CFF3A"/><path d="M22 72 L30 36 Q60 30 84 40 L82 52 Q56 46 34 60Z" fill="url(#rg)"/><circle cx="26" cy="74" r="3" fill="#7CFF3A"/></svg>`,
 comb:`<svg viewBox="0 0 100 100" fill="none"><rect x="10" y="30" width="80" height="12" rx="3" fill="#0d120b" stroke="#7CFF3A"/>${Array.from({length:19},(_,i)=>`<rect x="${13+i*4}" y="42" width="2" height="${i<9?28:22}" fill="#bbb"/>`).join('')}</svg>`,
 pole:`<svg viewBox="0 0 100 100"><rect x="38" y="16" width="24" height="68" rx="4" fill="#fff"/>${Array.from({length:7},(_,i)=>`<path d="M38 ${20+i*10} L62 ${10+i*10} L62 ${15+i*10} L38 ${25+i*10}Z" fill="${i%2?'#FFD21F':'#7CFF3A'}"/>`).join('')}<rect x="34" y="10" width="32" height="8" rx="3" fill="#ddd"/><rect x="34" y="82" width="32" height="8" rx="3" fill="#ddd"/></svg>`
};

export const DAYS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
export const TAPES={
  light:['Cortes modernos','Skin fade','Taper','Barba a navaja','Kids cut','La Vega'],
  dark:['Shenli Barber Studio','Estilo personalizado','Fresh cuts only','Barsito','Reserva por WhatsApp','SB']
};
export const IG_THUMBS=['mid-fade','fade-barba','skin-fade','kids-cut','textura'];
export const INSTAGRAM='https://www.instagram.com/shenlibarberstudio/';
export const INSTAGRAM_OWNER='https://www.instagram.com/shenli_barber/';
export const YOUTUBE='https://youtu.be/5CLROlKt2OM';
export const MAPS='https://www.google.com/maps/search/?api=1&query=Aspen+Plaza+Avenida+Imbert+La+Vega+Rep%C3%BAblica+Dominicana';
