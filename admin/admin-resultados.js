const MAX_PARTIDOS = 20; // hasta 20 partidos por fecha
let equiposData = [];

// Cargar equipos desde equipos.js o fetch (modo servidor)
fetch("../data/equipos.json")
    .then(res => res.json())
    .then(data => { 
        equiposData = data; 
        iniciarApp(); 
    })
    .catch(err => {
        console.warn("Fetch falló, usando equipos.js");
        equiposData = equipos; 
        iniciarApp();
    });

function iniciarApp() {
    const fechaSel = document.getElementById("fecha");
    const partidosDiv = document.getElementById("partidos");

    // Cargar fechas 1–21
    for (let i = 1; i <= 21; i++) {
        const op = document.createElement("option");
        op.value = i;
        op.textContent = "Fecha " + i;
        fechaSel.appendChild(op);
    }

    // Crear datalist para autocompletado
    const dl = document.createElement("datalist");
    dl.id = "listaEquipos";
    equiposData.forEach(eq => {
        const op = document.createElement("option");
        op.value = eq;
        dl.appendChild(op);
    });
    document.body.appendChild(dl);

    // Crear inputs de partidos
    for (let i = 0; i < MAX_PARTIDOS; i++) {
        const div = document.createElement("div");
        div.className = "partido";
        div.innerHTML = `
            <input list="listaEquipos" placeholder="Equipo Local" class="local">
            <input type="number" placeholder="Goles Local" min="0" class="gl">
            <input type="number" placeholder="Goles Visita" min="0" class="gv">
            <input list="listaEquipos" placeholder="Equipo Rival" class="visita">
        `;
        partidosDiv.appendChild(div);
    }

    // Botón guardar
    document.getElementById("guardar").addEventListener("click", guardarResultados);
}

function guardarResultados() {
    const fecha = document.getElementById("fecha").value;
    const partidosDiv = document.getElementById("partidos");
    const resultados = [];

    partidosDiv.querySelectorAll(".partido").forEach(div => {
        const local = div.querySelector(".local").value.trim();
        const gl = div.querySelector(".gl").value;
        const gv = div.querySelector(".gv").value;
        const visita = div.querySelector(".visita").value.trim();

        if (local && visita) { // solo guardar si hay equipos
            resultados.push({ local, gl, gv, visita });
        }
    });

    // Guardar en localStorage por ahora
    const key = "resultado_fecha_" + fecha;
    localStorage.setItem(key, JSON.stringify(resultados));

    alert("Resultados guardados para Fecha " + fecha + " (localStorage).");
}