let productos = [];

function guardarProducto() {

    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let categoria = document.getElementById("categoria").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;

    if (
        codigo === "" ||
        nombre === "" ||
        categoria === "" ||
        precio === "" ||
        cantidad === ""
    ) {
        alert("Todos los campos son obligatorios");
        return;
    }

    let producto = {
        codigo,
        nombre,
        categoria,
        precio,
        cantidad
    };

    productos.push(producto);

    mostrarProductos();

    alert("Producto registrado correctamente");

    limpiarFormulario();
}

function mostrarProductos() {

    let tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    productos.forEach((producto, indice) => {

        tabla.innerHTML += `
            <tr>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>₡${producto.precio}</td>
                <td>${producto.cantidad}</td>
                <td>
                    <button
                        class="eliminar"
                        onclick="eliminarProducto(${indice})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function buscarProducto() {

    let codigoBuscar = prompt("Ingrese el código del producto");

    let producto = productos.find(
        p => p.codigo === codigoBuscar
    );

    if (producto) {
        alert(
            "Producto encontrado:\n\n" +
            "Nombre: " + producto.nombre +
            "\nCategoría: " + producto.categoria +
            "\nPrecio: ₡" + producto.precio +
            "\nCantidad: " + producto.cantidad
        );
    } else {
        alert("Producto no encontrado");
    }
}

function eliminarProducto(indice) {

    let confirmar = confirm(
        "¿Desea eliminar este producto?"
    );

    if (confirmar) {

        productos.splice(indice, 1);

        mostrarProductos();

        alert("Producto eliminado correctamente");
    }
}

function limpiarFormulario() {

    document.getElementById("codigo").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";
}