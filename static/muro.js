const btnPublicar = document.getElementById("btn-publicar");
const formRecado = document.getElementById("form-recado");
const inputAutor = document.getElementById("input-autor");
const inputTexto = document.getElementById("input-texto");
const muroLista = document.getElementById("muro-lista");

const ESTILOS_TARJETA = [
  "border-warning bg-warning-subtle",
  "border-success bg-success-subtle",
  "border-info bg-info-subtle",
];

let indiceEstilo = Number(muroLista ? muroLista.dataset.count || 0 : 0) % ESTILOS_TARJETA.length;

function obtenerCsrf() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.getAttribute("content") : "";
}

function crearTarjeta(autor, texto) {
  const vacio = document.getElementById("sin-recados");
  if (vacio) vacio.remove();

  const col = document.createElement("div");
  col.className = "col-md-4";

  const article = document.createElement("article");
  article.className = `card h-100 shadow-sm ${ESTILOS_TARJETA[indiceEstilo]}`;
  indiceEstilo = (indiceEstilo + 1) % ESTILOS_TARJETA.length;

  const body = document.createElement("div");
  body.className = "card-body";

  const h2 = document.createElement("h2");
  h2.className = "h6 fw-bold text-dark";
  h2.textContent = autor;

  const p = document.createElement("p");
  p.className = "card-text mb-0";
  p.textContent = texto;

  body.appendChild(h2);
  body.appendChild(p);
  article.appendChild(body);
  col.appendChild(article);

  muroLista.prepend(col);
}

if (btnPublicar && formRecado) {
  btnPublicar.addEventListener("click", () => {
    formRecado.classList.toggle("d-none");
    inputAutor.focus();
  });

  formRecado.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const autor = inputAutor.value.trim();
    const texto = inputTexto.value.trim();
    if (!autor || !texto) return;

    const respuesta = await fetch("/api/recados/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": obtenerCsrf(),
      },
      body: JSON.stringify({ autor, texto, avatar: "pikachu" }),
    });

    if (!respuesta.ok) return;

    const guardado = await respuesta.json();
    crearTarjeta(guardado.autor, guardado.texto);

    inputAutor.value = "";
    inputTexto.value = "";
    formRecado.classList.add("d-none");
  });
}
