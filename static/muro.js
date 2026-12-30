const lista = document.querySelector("#lista");
const formulario = document.querySelector("#formulario");

const ESTILOS_TARJETA = [
  "border-warning bg-warning-subtle",
  "border-success bg-success-subtle",
  "border-info bg-info-subtle",
];

// Pide a PokeAPI la imagen del Pokémon
async function imagenDe(pokemon) {
  const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
  if (!respuesta.ok) {
    return "";
  }
  const datos = await respuesta.json();
  return datos.sprites.front_default;
}

// Pide los recados a la API del muro y los dibuja
async function cargarRecados() {
  const respuesta = await fetch("/api/recados/");
  const recados = await respuesta.json();
  lista.innerHTML = "";

  for (let i = 0; i < recados.length; i++) {
    const recado = recados[i];
    const estilo = ESTILOS_TARJETA[i % ESTILOS_TARJETA.length];

    const li = document.createElement("li");
    li.className = "col-md-4";

    const card = document.createElement("article");
    card.className = `card h-100 shadow-sm ${estilo}`;

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column align-items-start gap-2";

    const img = document.createElement("img");
    img.src = await imagenDe(recado.avatar);
    img.alt = recado.avatar;
    img.width = 64;
    img.height = 64;

    const autor = document.createElement("h2");
    autor.className = "h6 fw-bold text-dark mb-0";
    autor.textContent = recado.autor;

    const texto = document.createElement("p");
    texto.className = "card-text mb-0";
    texto.textContent = recado.texto;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn btn-sm btn-outline-danger mt-auto";
    boton.textContent = `❤️ ${recado.likes}`;
    boton.addEventListener("click", async () => {
      await fetch(`/api/recados/${recado.id}/like/`, { method: "POST" });
      cargarRecados();
    });

    body.append(img, autor, texto, boton);
    card.append(body);
    li.append(card);
    lista.append(li);
  }
}

// Publica un recado nuevo
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const nuevo = {
    autor: document.querySelector("#autor").value,
    texto: document.querySelector("#texto").value,
    avatar: document.querySelector("#avatar").value || "pikachu",
  };

  const respuesta = await fetch("/api/recados/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevo),
  });

  if (respuesta.ok) {
    document.querySelector("#texto").value = "";
    cargarRecados();
  } else {
    alert("El recado no es válido (vacío o de más de 280 letras).");
  }
});

cargarRecados();
