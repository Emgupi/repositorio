const inputNombre = document.getElementById("nombre");
const botonBuscar = document.getElementById("botonBuscar");
const nombreProducto = document.getElementById("nombreProducto");
const precio = document.getElementById("precio");
const imagen = document.getElementById("imagen");

// Datos de tenis Nike (simulado)
const tenisNike = [
    { title: "Air Max 90", price: 120, imageUrl: "imagenes/max.jpeg" },
    { title: "Air Force 1", price: 100, imageUrl: "imagenes/air.jpeg" },
    { title: "Jordan 1", price: 150, imageUrl: "imagenes/jordan.jpeg" }
];
function buscarTenis() {
    const nombre = inputNombre.value.toLowerCase();
    const resultado = tenisNike.find(t => t.title.toLowerCase().includes(nombre));

    if (resultado) {
        nombreProducto.innerText = resultado.title;
        precio.innerText = `$${resultado.price}`;
        imagen.src = resultado.imageUrl;
    } else {
        nombreProducto.innerText = "Tenis no encontrado";
        precio.innerText = "";
        imagen.src = "https://via.placeholder.com/150?text=No+disponible";
    }
}

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarTenis();
});
