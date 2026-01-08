var maxPartidos = 20;
var contenedor = document.getElementById("partidos");

// Generar inputs
for (var i = 0; i < maxPartidos; i++) {
  var fila = document.createElement("div");
  fila.classList.add("fila-partido");

  fila.innerHTML = 
  '<input placeholder="Equipo Local" class="local equipoInput">' +
  '<input type="number" placeholder="GL" class="gL" min="0">' +
  '<span> - </span>' +
  '<input type="number" placeholder="GV" class="gV" min="0">' +
  '<input placeholder="Equipo Visita" class="visita equipoInput">';

  contenedor.appendChild(fila);
}

function guardar() {
  var fecha = Number(document.getElementById("numFecha").value);
  if (!fecha) {
    alert("Debes indicar la fecha");
    return;
  }

  var filas = contenedor.querySelectorAll(".fila-partido");
  var partidos = [];

  filas.forEach(function(f) {
    
    var local = f.querySelector(".local").value.trim();
    var visita = f.querySelector(".visita").value.trim();
    var gL = f.querySelector(".gL").value;
    var gV = f.querySelector(".gV").value;

    if (local && visita) {
      partidos.push({
        local: local,
        golesLocal: gL === "" ? null : Number(gL),
        golesVisita: gV === "" ? null : Number(gV),
        visita: visita
      });
    }
  });

  var fechas = JSON.parse(localStorage.getItem("fechas")) || [];
  fechas[fecha - 1] = { numero: fecha, partidos: partidos };
  localStorage.setItem("fechas", JSON.stringify(fechas));

  alert("Fecha " + fecha + " guardada con " + partidos.length + " partidos");
}