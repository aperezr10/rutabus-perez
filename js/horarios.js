const rutas = {
  "1": { recorrido: "Campus – Centro", salida: "06:30", llegada: "07:15", ultimoDia: 5 },
  "2": { recorrido: "Campus – Terminal", salida: "07:00", llegada: "07:50", ultimoDia: 5 },
  "3": { recorrido: "Campus – Mercado", salida: "08:00", llegada: "08:40", ultimoDia: 6 }
};

document.getElementById("consulta-horario").addEventListener("submit", (event) => {
  event.preventDefault();
  const selectorRuta = document.getElementById("ruta");
  const selectorDia = document.getElementById("dia");
  const ruta = rutas[selectorRuta.value];
  const dia = selectorDia.options[selectorDia.selectedIndex].text;
  const resultado = document.getElementById("resultado");

  if (Number(selectorDia.value) > ruta.ultimoDia) {
    resultado.textContent = `Ruta ${selectorRuta.value} · ${ruta.recorrido}. No hay servicio el día seleccionado (${dia.toLowerCase()}).`;
    return;
  }

  resultado.textContent = `Ruta ${selectorRuta.value} · ${ruta.recorrido} · ${dia}. Sale a las ${ruta.salida} y llega a las ${ruta.llegada}.`;
});
