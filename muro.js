// 1. Busca el botón y el contenedor de los post-its
let boton = document.querySelector("button");
let lista = document.querySelector("#lista-recados");

// 2. Cuando le den clic...
boton.addEventListener("click", () => {
  // 3. pregunta el nombre y el recado
  let nombre = prompt("¿Quién escribe el recado?") || "Compañero";
  let texto = prompt("Escribe tu recado");

  // Si escribió algo (y no le dio a Cancelar)...
  if (texto && texto.trim() !== "") {
    // 4. agrégalo al muro como un nuevo post-it con diseño Bootstrap
    lista.innerHTML += `
      <div class="col-md-4">
        <article class="card h-100 border-primary bg-primary-subtle shadow-sm">
          <div class="card-body">
            <h2 class="h6 fw-bold text-dark">${nombre}</h2>
            <p class="card-text mb-0">${texto}</p>
          </div>
        </article>
      </div>
    `;
  }
});
