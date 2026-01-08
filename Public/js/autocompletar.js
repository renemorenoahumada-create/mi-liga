function autocompletar(input, lista) {
  input.addEventListener("input", function () {
    var valor = this.value.toLowerCase();

    var sugerencias = lista.filter(function (item) {
      return item.toLowerCase().includes(valor);
    });

    mostrarLista(this, sugerencias);
  });

  input.addEventListener("blur", function () {
    setTimeout(function () {
      cerrarListas();
    }, 200);
  });
}

function mostrarLista(input, opciones) {
  cerrarListas();

  var contenedor = document.createElement("div");
  contenedor.classList.add("autocomplete-list");
  
  opciones.forEach(function (op) {
    var item = document.createElement("div");
    item.classList.add("autocomplete-item");
    item.innerText = op;
    item.addEventListener("mousedown", function () {
      input.value = op;
      cerrarListas();
    });
    contenedor.appendChild(item);
  });

  input.parentNode.appendChild(contenedor);
}

function cerrarListas() {
  var listas = document.querySelectorAll(".autocomplete-list");
  listas.forEach(function (l) {
    l.remove();
  });
}