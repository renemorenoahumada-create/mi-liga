fetch("http://localhost:3000/datos")
  .then(res => res.json())
  .then(data => {
    const contenedor = document.getElementById("contenedorResultados");

    if (data.resultados.length === 0) {
      contenedor.innerHTML = "<p>Aún no hay resultados</p>";
      return;
    }

    data.resultados.forEach(r => {
      contenedor.innerHTML += `
        <div>
          <strong>Fecha ${r.fecha}</strong><br>
          ${r.local} ${r.goles_local} - ${r.goles_visita} ${r.visita}
        </div>
      `;
    });
  });