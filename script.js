const btnBuscar = document.getElementById("btnBuscar");
const inputBusqueda = document.getElementById("busqueda");
const resultado = document.getElementById("resultado");

btnBuscar.addEventListener("click", buscarPersonaje);

async function buscarPersonaje() {

    const valor = inputBusqueda.value.trim();

    if (valor === "") {

        resultado.innerHTML = `
            <div class="mensaje">
                Por favor, ingresá un nombre o un ID
            </div>
        `;

        return;
    }

    let url = "";

    if (isNaN(valor)) {

        url = `https://rickandmortyapi.com/api/character/?name=${valor}`;

    } else {

        url = `https://rickandmortyapi.com/api/character/${valor}`;
    }

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Error");
        }

        const data = await response.json();

        let personaje;

        if (isNaN(valor)) {

            personaje = data.results[0];

        } else {

            personaje = data;
        }

        let claseEstado = "";

        if (personaje.status === "Alive") {

            claseEstado = "alive";

        } else if (personaje.status === "Dead") {

            claseEstado = "dead";

        } else {

            claseEstado = "unknown";
        }

        resultado.innerHTML = `

            <div class="card-personaje">

                <img src="${personaje.image}" alt="${personaje.name}">

                <div class="card-body">

                    <h2>${personaje.name}</h2>

                    <div class="estado ${claseEstado}">
                        ${personaje.status}
                    </div>

                    <div class="info">
                        <span>Especie:</span>
                        ${personaje.species}
                    </div>

                    <div class="info">
                        <span>Última ubicación:</span>
                        ${personaje.location.name}
                    </div>

                </div>

            </div>

        `;

    } catch (error) {

        resultado.innerHTML = `
            <div class="mensaje">
                Personaje no encontrado
            </div>
        `;
    }
}