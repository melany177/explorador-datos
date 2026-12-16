async function obtenerImagen(raza) {
    try {
        const respuesta = await fetch(`https://dog.ceo/api/breed/${raza}/images/random`);
        const datos = await respuesta.json();
        console.log(raza, datos);
        if (datos.status === "success") {
            return datos.message;
        } else {
            return "";
        }
    } catch (error) {
        console.error("Error en", raza, error);
        return "";
    }
}

async function cargarTabla() {
    const perros = [
        { id: 1, razaCodigo: "chihuahua", razaMostrar: "Chihuahua" },
        { id: 2, razaCodigo: "beagle", razaMostrar: "Beagle" },
        { id: 3, razaCodigo: "pug", razaMostrar: "Pug" },
        { id: 4, razaCodigo: "husky", razaMostrar: "Husky" },
        { id: 5, razaCodigo: "labrador", razaMostrar: "Labrador" },
        { id: 6, razaCodigo: "retriever/golden", razaMostrar: "Golden Retriever" },
        { id: 7, razaCodigo: "boxer", razaMostrar: "Boxer" },
        { id: 8, razaCodigo: "dalmatian", razaMostrar: "Dalmatian" }
    ];

    const cuerpo = document.getElementById("cuerpoTabla");
    const buscador = document.getElementById("buscador");

    async function mostrarPerros(lista) {
        cuerpo.innerHTML = "";
        for (const perro of lista) {
            const urlImagen = await obtenerImagen(perro.razaCodigo);
            let imagenHtml = "";
            if (urlImagen !== "") {
                imagenHtml = `<img src="${urlImagen}" width="100" height="100" style="object-fit:cover;">`;
            } else {
                imagenHtml = `<span>Sin imagen</span>`;
            }
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${perro.id}</td>
                <td>${perro.razaMostrar}</td>
                <td>${imagenHtml}</td>
            `;
            cuerpo.appendChild(fila);
        }
    }

    await mostrarPerros(perros);

    buscador.addEventListener("input", async () => {
        const texto = buscador.value.toLowerCase();
        const filtrados = perros.filter(p => p.razaMostrar.toLowerCase().includes(texto));
        await mostrarPerros(filtrados);
    });
}

cargarTabla();