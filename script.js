
const PARA = "mi andyyy";          
const DE   = "Tu novio que te ama con todo el corazón";       


const MENSAJES = [
 ["💌","Empezamos","Hoy empieza la cuenta atrás. Gracias por hacer que cada día se sienta como Navidad."],
 ["🎁","Regalito","Haces que cada día a tu sean especiales y un regalo para mi."],
 ["🎶","Una canción que me recuerda a ti","In My Life - The beatles."],
 ["🧦","Vale por un masaje","Cupón válido por un masaje de pies. Sin fecha de caducidad."],
 ["📸","Recuerdo favorito","", "media/dia-5.jpg"],
 ["🍪","Más navidades","Nuestra segunda navidad juntos, no sabes las ganas que tengo de estar contigo, espero que está navidad sea una de muchas."],
 ["🎬","Noche de película","Tú escoges la película mi amor."],
 ["🌟","Lo que admiro","Eres increible corazón. Hoy me di cuenta otra vez."],
 ["😍","Solo tu","Solo tu me haces sentir así, solo tu me iluminas a mi, porque ayer te vi y lo entendi, la magia que hay en ti."],
 ["✉️","Buldak con elote","Cupón válido por un buldak con elote jajaj."],
 ["🧑🏻‍🤝‍👩🏻","5 cosas que me enamoraron de ti","Eres una grandisima persona, amable y considerada con las personas, inteligente, amas a los animalitos, eres muy alegre y le encuentras lo positivo a las cosas."],
 ["☕","A seguir catando todas las cafeterias","", "media/dia-12.jpg"],
 ["🎞️","Foto de nuestra ultima cita","", "media/dia-13.jpg"],
 ["💭","Un sueño juntos","Cuéntame un sueño que quieras cumplir con nosotros el próximo año."],
 ["📅","Días para verte","46 días aprox para verte amor de mi vida."],
 ["🎲","Noche de juegos","Robloxito(la de tachar los cuadritos no q pierdo)."],
 ["🍵","Matcha","Cupón válido por una un matcha."],
 ["🌙","Cita bajo las estrellas","Salimos a mirar el cielo un rato. Sin celular, solo tú y yo."],
 ["🧣","Abrazo largo","Vale por un abrazo de diez minutos. Cuento el tiempo en serio."],
 ["🍰","Slime","Cita de esos zuru slimes que se aplastan."],
 ["💫","Qué harías?","Aqui nos vamos a casaar", "media/dia-21.jpeg"],
 ["✈️","Viajar juntos","Quisiera viajar y conocer el mundo contigo, pero siempre mi lugar será donde tu estés."],
 ["🎄","Cuenta regresiva","Faltan dos noches para Navidad. Hoy solo quiero pasar la tarde contigo."],
 ["🥂","Nochebuena","Esta noche brindamos por nosotros y por todo lo que viene."],
 ["❤️","Feliz Navidad","Tú eres mi mejor regalo. Gracias por este año y por todos los que vienen. Te amo con toda mi alma, estos meses a distancia fueron dificiles pero no sabes las ganas que tengo de verte, simplemente eres lo mejor que me ha pasado andyy."]
];


const MESES_FIN = 11; // diciembre
const $ = id => document.getElementById(id);
const KEY = "adviento-abiertas";

function diaActual(){
  // Vista previa para probar: añade #prueba-15 a la dirección
  const h = location.hash.match(/^#prueba-(\d{1,2})$/);
  if (h) return Math.min(+h[1], 25);
  const f = new Date();
  if (f.getMonth() < 2) return 25; // enero y febrero: todo abierto
  return f.getMonth() < MESES_FIN ? 0 : Math.min(f.getDate(), 25);
}
const esPrueba = () => /^#prueba-\d{1,2}$/.test(location.hash);

function leer(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ return []; } }
function guardar(a){ try { localStorage.setItem(KEY, JSON.stringify(a)); } catch(e){} }

let toastT;
function aviso(t){
  const el = $("toast"); el.textContent = t; el.classList.add("ver");
  clearTimeout(toastT); toastT = setTimeout(()=>el.classList.remove("ver"), 2600);
}

function pintar(){
  const hoy = diaActual(), abiertas = esPrueba() ? [] : leer();
  $("titulo").textContent = "Para " + PARA;
  $("firma").textContent = "Con todo mi amor, " + DE + " ♥";
  $("estado").textContent = hoy === 0 ? "Empieza el 1 de diciembre"
    : hoy >= 25 ? "Ya están todas las sorpresas" : "Hoy se abre la casilla " + hoy;
  const g = $("grid"); g.innerHTML = "";
  for (let n = 1; n <= 25; n++){
    const bloq = n > hoy, abierta = abiertas.includes(n) && !bloq;
    const c = document.createElement("div");
    c.className = "casilla" + (bloq ? " bloqueada" : "") + (abierta ? " abierta" : "") + (n === hoy ? " hoy" : "");
    c.innerHTML = '<div class="sello"><div class="marco"><button type="button" aria-label="Casilla ' + n + (bloq ? ", bloqueada" : "") + '">' +
      (abierta ? MENSAJES[n-1][0] : "") + '</button><div class="puerta"><img src="img/dia-' + n + '.webp" alt="" draggable="false"></div></div></div>';
    c.querySelector("button").addEventListener("click", () => abrir(n, c));
    g.appendChild(c);
  }
}

// Muestra la foto o el video del día (si hay). Si el archivo no existe, no se muestra nada.
function ponerMedia(src){
  const box = $("mMedia"); box.innerHTML = "";
  if (!src){ box.hidden = true; return; }
  const esVideo = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);
  const el = document.createElement(esVideo ? "video" : "img");
  el.src = src;
  if (esVideo){ el.controls = true; el.setAttribute("playsinline",""); el.preload = "metadata"; }
  else { el.alt = ""; }
  el.addEventListener("error", () => { box.hidden = true; console.warn("No se encontró el archivo: " + src); });
  box.appendChild(el); box.hidden = false;
}

function abrir(n, c){
  if (n > diaActual()){
    c.classList.remove("tiembla"); void c.offsetWidth; c.classList.add("tiembla");
    const faltan = n - diaActual();
    aviso(diaActual() === 0 ? "Aún no es diciembre. ¡Paciencia, amor!" :
      "Todavía no. Esta casilla se abre en " + faltan + (faltan === 1 ? " día." : " días."));
    return;
  }
  const m = MENSAJES[n-1];
  if (!esPrueba()){
    const a = leer(); if (!a.includes(n)){ a.push(n); guardar(a); }
  }
  c.classList.add("abierta"); c.querySelector("button").textContent = m[0];
  $("mIcono").textContent = m[0]; $("mDia").textContent = n + " de diciembre";
  $("mTitulo").textContent = m[1]; $("mTexto").textContent = m[2];
  $("mTexto").hidden = !m[2];
  ponerMedia(m[3]);
  setTimeout(() => $("modal").showModal(), 350);
}

// Corazones y copos que caen despacio
(function(){
  const s = ["❄","♥","❄","💗","❅","♥"];
  for (let i = 0; i < 14; i++){
    const e = document.createElement("span");
    e.className = "cae"; e.textContent = s[i % s.length];
    e.style.left = (Math.random()*100) + "vw";
    e.style.fontSize = (12 + Math.random()*16) + "px";
    e.style.animationDuration = (12 + Math.random()*14) + "s";
    e.style.animationDelay = (-Math.random()*20) + "s";
    e.style.color = i % 2 ? "#ff8fb0" : "#e0a95a";
    document.body.appendChild(e);
  }
})();

$("cerrar").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("close", () => { const v = $("mMedia").querySelector("video"); if (v) v.pause(); });
$("modal").addEventListener("click", e => { if (e.target === $("modal")) $("modal").close(); });
window.addEventListener("hashchange", pintar);
pintar();
let ultimo = diaActual();
setInterval(() => { if (diaActual() !== ultimo){ ultimo = diaActual(); pintar(); } }, 60000);
