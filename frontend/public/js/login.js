
// Obtener los elementos del formulario
const formulario = document.getElementById('formLogin');
const mensaje = document.getElementById('mensaje');

// Detectar cuando el usuario envía el formulario
formulario.addEventListener('submit', async (evento) => {

    // evitar que la página se recargue
    evento.preventDefault();

    // aqui se obtienen los valores de los campos del formulario
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    try {

        // Enviar los datos al servidor mediante POST
        const respuesta = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo: correo,
                contrasena: contrasena
            })
        });

        // Obtener el mensaje enviado por el servidor
        const resultado = await respuesta.text();

        // Mostrar el mensaje en la página
        mensaje.textContent = resultado;

        // Si el inicio de sesión fue exitoso
        if (respuesta.ok) {

            // Redirigir al catálogo
            window.location.href = '/catalogo-pagina';
        }

    } catch (error) {

        // Mostrar un mensaje si no hay conexión con el servidor
        mensaje.textContent = 'No se pudo conectar con el servidor';
    }

});
