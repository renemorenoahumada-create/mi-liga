const MAX_PARTIDOS = 20;

// Flag según la página
const esProgramacion = document.title.includes("Programación");

let equiposData = [];

// Cargar equipos (modo servidor o sin servidor)
fetch("../data/equipos.json")
    .then(res => res.json())
    .then(data => { equiposData = data; iniciarApp(); })
    .catch(err => { 
        console.warn("Fetch falló, usando equipos.js");
        equiposData = equipos; 
        iniciarApp(); 
    });

function iniciarApp() {
    const fechaSel = document.getElementById("fecha");
    const partidosDiv = document.getElementById("partidos");

    // Cargar fechas
    for (let i = 1; i <= 21; i++) {
        const op = document.createElement("option");
        op.value = i;
        op.textContent = "Fecha " + i;
        fechaSel.appendChild(op);
    }

    // Datalist autocompletar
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

        if (esProgramacion) {
            // Inputs para PROGRAMACIÓN
            div.innerHTML = `
                <input type="time" class="hora">
                <input list="listaEquipos" placeholder="Equipo Local" class="local">
                <input list="listaEquipos" placeholder="Equipo Rival" class="visita">
                <input type="text" placeholder="Cancha" class="cancha">
            `;
        } else {
            // Inputs para RESULTADOS
            div.innerHTML = `
                <input list="listaEquipos" placeholder="Equipo Local" class="local">
                <input type="number" placeholder="Goles Local" min="0" class="gl">
                <input type="number" placeholder="Goles Visita" min="0" class="gv">
                <input list="listaEquipos" placeholder="Equipo Rival" class="visita">
            `;
        }

        partidosDiv.appendChild(div);
    }

    // Botón guardar
    document.getElementById("guardar").addEventListener("click", guardar);
}

function guardar() {
    const fecha = document.getElementById("fecha").value;
    const partidosDiv = document.getElementById("partidos");
    const partidos = [];

    partidosDiv.querySelectorAll(".partido").forEach(div => {
        if (esProgramacion) {
            const hora = div.querySelector(".hora").value;
            const local = div.querySelector(".local").value.trim();
            const visita = div.querySelector(".visita").value.trim();
            const cancha = div.querySelector(".cancha").value.trim();

            if (hora && local && visita && cancha) {
                partidos.push({ hora, local, visita, cancha });
            }
        } else {
            const local = div.querySelector(".local").value.trim();
            const gl = div.querySelector(".gl").value;
            const gv = div.querySelector(".gv").value;
            const visita = div.querySelector(".visita").value.trim();

            if (local && visita) {
                partidos.push({ local, gl, gv, visita });
            }
        }
    });

    const key = esProgramacion ? "programacion_fecha_" + fecha : "resultado_fecha_" + fecha;
    localStorage.setItem(key, JSON.stringify(partidos));

    alert((esProgramacion ? "Programación" : "Resultados") + " guardada para Fecha " + fecha + " (localStorage)");
}