/* Insights del portafolio. Para añadir uno, copia una línea y cambia sus datos.
   "desde" (opcional, AAAA-MM-DD) lo oculta hasta esa fecha. */
(function(){
var INSIGHTS=[
  {"titulo": "Luthia", "img": "img/luthia_insight.png", "msg": "10 de diciembre de 2026 · Publiqué mi archivo interactivo de ocarina, con partituras y digitaciones para ocarina de 12 agujeros. Lo hice porque no encontraba una página que me enseñara como yo quería."},
  {"titulo": "Cúmulo estelar", "img": "img/cumulo_insight.png", "msg": "18 de diciembre de 2026 · Publiqué mi galaxia de juegos completados, donde cada juego se convierte en una estrella, un planeta o un sol."},
  {"titulo": "Ajedrez Arcano", "img": "img/arcano_insight.png", "msg": "26 de diciembre de 2026 · Publiqué mi ajedrez con piezas especiales, para jugar contra la máquina o entre dos personas."},
  {"titulo": "La ciudad de las horas sueltas", "img": "img/horas_insight.png", "msg": "9 de octubre de 2026 · Publiqué La ciudad de las horas sueltas, mi colección de relatos."},
  {"titulo": "Instagram", "img": "img/instagram_insight.png", "msg": "Septiembre de 2026 · Abrí mi cuenta @kurakuma._.art, donde comparto mis bocetos en grafito."},
  {"titulo": "TikTok", "img": "img/tiktok_insight.png", "msg": "1 de diciembre de 2026 · Abrí mi cuenta de TikTok para compartir también lo que hago allí."},
  {"titulo": "itch.io", "img": "img/itch_insight.png", "msg": "22 de octubre de 2026 · Abrí mi cuenta de itch.io y publiqué ese mismo día Pong mal programado, mi primer juego."},
  {"titulo": "Wattpad", "img": "img/wattpad_insight.png", "msg": "9 de octubre de 2026 · Abrí mi perfil y publiqué La ciudad de las horas sueltas, mi colección de relatos."},
  {"titulo": "Inkspired", "img": "img/inkspired_insight.png", "msg": "9 de octubre de 2026 · Abrí mi perfil y publiqué también aquí La ciudad de las horas sueltas."},
  {"titulo": "Primera Navidad de Lucion", "img": "img/lucion_navidad_insight.png", "msg": "25 de diciembre de 2026 · Un chiste mío: una forma más humana de tratar a Lucion, mi personaje.", "desde": "2026-12-25"},
  {"titulo": "Primer retrato anime", "img": "img/l_insight.png", "msg": "7 de marzo de 2025 · Retrato de L Lawliet (Death Note), mi primer personaje anime. De aquí salió todo lo demás."},
  {"titulo": "Tomie", "img": "img/tomie_insight.png", "msg": "16 de marzo de 2025 · Dibujo de Tomie (Junji Ito). Me enseñó el estilo y el cabello, y me enamoró de él."},
  {"titulo": "Primer juego en Godot", "img": "img/godot_insight.png", "msg": "Hacia el 15 de octubre de 2026 · Empecé en Godot una semana antes de publicar, con el reto de aprender un motor nuevo."},
  {"titulo": "Pong mal programado", "img": "img/pong_insight.png", "msg": "22 de octubre de 2026 · Mi primer juego hecho en Godot, publicado el mismo día que abrí mi cuenta de itch.io."},
  {"titulo": "Breakout mal programado", "img": "img/breakout_insight.png", "msg": "14 de noviembre de 2026 · Publicado en itch.io."},
  {"titulo": "Primera melodía en ocarina", "img": "img/ocarina_insight.png", "msg": "Hacia el 20 de noviembre de 2026 · Empecé el 12 de noviembre y a los pocos días ya tocaba mis primeras melodías."}
];
var HUECOS=1;
var cont=document.querySelector('.insights'); if(!cont) return;
INSIGHTS.forEach(function(d){
  var caja=document.createElement('div'), img=document.createElement('img');
  caja.className='insight'; caja.tabIndex=0;
  caja.dataset.titulo=d.titulo; caja.dataset.msg=d.msg;
  if(d.desde) caja.dataset.desde=d.desde;
  img.width=img.height=128; img.alt='Insight: '+d.titulo;
  img.onerror=function(){caja.remove();};
  img.src=d.img;
  caja.appendChild(img); cont.appendChild(caja);
});
for(var i=0;i<HUECOS;i++){
  var v=document.createElement('div');
  v.className='insight vacio'; v.setAttribute('aria-hidden','true');
  v.innerHTML='<span class="hueco"></span>'; cont.appendChild(v);
}
})();
