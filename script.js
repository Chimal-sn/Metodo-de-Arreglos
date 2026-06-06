const productos = [
    { nombre: "Camiseta", precio: 15, categoria: "Ropa" },
    { nombre: "Laptop", precio: 800, categoria: "Electrónica" },
    { nombre: "Libro", precio: 12, categoria: "Educación" },
    { nombre: "Zapatos", precio: 50, categoria: "Ropa" },
    { nombre: "Celular", precio: 600, categoria: "Electrónica" },
];

const precioMenor100 = productos.filter(producto => producto.precio < 100);

console.log("Estos son los productos que tienen un precio menor a 100:", precioMenor100);

const ordernAlfabetico = productos.sort((a, b) => a.nombre.localeCompare(b.nombre));

console.log("Estos son los productos ordenados alfabéticamente y mostrados unicamente por su nombre", ordernAlfabetico.map(producto => producto.nombre));

const productosTotal = productos.reduce((total, producto) => total + producto.precio, 0);

console.log("Este es el precio total por todos los productos: ", productosTotal)


