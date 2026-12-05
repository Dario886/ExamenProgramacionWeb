
// Obtener los elementos del HTML
const contenedorCatalogo = document.getElementById('contenedorCatalogo');
const mensaje = document.getElementById('mensaje');
const btnCerrarSesion = document.getElementById('btnCerrarSesion');

// aqui se define la función para cargar el catálogo de automóviles
async function cargarCatalogo() {

    try {

        // se solicita al servidor la información del catálogo
        const respuesta = await fetch('/catalogo');

        // se verifica si el usuario no está autenticado
        if (respuesta.status === 401) {
            window.location.href = '/';
            return;
        }

        // se verifica si la respuesta del servidor es correcta
        if (!respuesta.ok) {
            throw new Error('No se pudo consultar el catálogo');
        }

        // esta linea conviert la respuesta JSON en un arreglo
        const productos = await respuesta.json();

        // Verificar si existen productos
        if (productos.length === 0) {
            mensaje.textContent = 'No hay automóviles disponibles';
            return;
        }

        // Recorrer los productos obtenidos
        productos.forEach((producto) => {

            // Crear una tarjeta para cada automóvil
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('tarjeta');

            // Agregar la información del automóvil
            tarjeta.innerHTML = `
                <img src="/img/${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${Number(producto.precio).toLocaleString('es-MX')}</p>
            `;

            // Agregar la tarjeta al catálogo
            contenedorCatalogo.appendChild(tarjeta);

        });

    } catch (error) {

        // Mostrar el mensaje de error
        mensaje.textContent = error.message;
    }
}

// Ejecutar la función al cargar la página
cargarCatalogo();


// Función para cerrar sesión
btnCerrarSesion.addEventListener('click', async () => {

    try {

        // Enviar solicitud POST para cerrar sesión
        const respuesta = await fetch('/logout', {
            method: 'POST'
        });

        // Obtener el mensaje del servidor
        const resultado = await respuesta.text();

        // Mostrar el mensaje recibido
        mensaje.textContent = resultado;

        // Si se cerró correctamente la sesión
        if (respuesta.ok) {

            // Regresar a la página de inicio de sesión
            window.location.href = '/';
        }

    } catch (error) {

        mensaje.textContent = 'No se pudo cerrar la sesión';
    }

});
