const TOTAL_FECHAS = 21;
const PARTIDOS_POR_FECHA = 13;

const linksContainer = document.getElementById("links-fechas");
const contenedorFechas = document.getElementById("contenedor-fechas");

// EJEMPLO DE DATOS (VACÍO POR AHORA)
const programacion = {
  // fecha-1: [ { local, visita, dia, hora } ]
};

// LINKS
for (let i = 1; i <= TOTAL_FECHAS; i++) {
  const link = document.createElement("a");
  link.href = "#fecha-" + i;
  link.textContent = "Fecha " + i;
  link.className = "link-fecha";
  linksContainer.appendChild(link);
}

// FECHAS
for (let i = 1; i <= TOTAL_FECHAS; i++) {
  const seccion = document.createElement("section");
  seccion.id = "fecha-" + i;
  seccion.className = "fecha";

  const titulo = document.createElement("h2");
  titulo.textContent = "Fecha " + i;

  const contPartidos = document.createElement("div");
  contPartidos.className = "partidos";

  const mensaje = document.createElement("p");
  mensaje.className = "pendiente";
  mensaje.textContent = "Programación aún no disponible";

  // SI HAY DATOS, MOSTRAR PARTIDOS
  if (programacion["fecha-" + i]) {
    mensaje.style.display = "none";

    programacion["fecha-" + i].forEach(p => {
      const div = document.createElement("div");
      div.className = "partido";
      div.textContent = p.local + " vs " + p.visita + " - " + p.dia + " " + p.hora;
      contPartidos.appendChild(div);
    });
  }

  seccion.appendChild(titulo);
  seccion.appendChild(contPartidos);
  seccion.appendChild(mensaje);

  contenedorFechas.appendChild(seccion);
}
fetch("data/equipos.json")
  .then(res => res.json())
  .then(equipos => {
      const datalist = document.getElementById("listaEquipos");
      equipos.forEach(eq => {
          const option = document.createElement("option");
          option.value = eq;
          datalist.appendChild(option);
      });
  })
  .catch(err => console.error("Error cargando equipos:", err));