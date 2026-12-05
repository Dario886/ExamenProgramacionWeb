//este archivo sirve para manejar la logica de inicio de sesion y comunicarse con la bd a traves del modelo Usuario.js
//aqui se define que el controllador pueda tener acceso a Usuario.js para poder utilizar la funcion buscarPorCorreo
const Usuario = require('../models/Usuario');


const iniciarSesion = (req, res) => {
    //aqui se obtienen los datos del formulario de inicio de sesion que se envia desde el front-end
    const { correo, contrasena } = req.body;

    if(!correo || !contrasena) {
        return res.status(400).send('Todos lo campos son obliratorios')
    }
    //aqui se llama a la funcion buscarPorCorreo que se encuentra en Usuario.js para buscar el usuario en la bd
    Usuario.buscarPorCorreo(correo, (error, resultados) => {
        if(error){
            console.log('Error de MySQL:', error);
            return res.status(500).send('Error al consultar el usuario');

        }
        //aqui se valida si el correo existe en la bd y si la contraseña es correcta, si no lo es se envia un mensaje de error al front-end
        if(resultados.length === 0){
            return res.status(404).send('El correo no esta registrado');
        }

        const usuario = resultados[0];
//aqui se valida si la contraseña en la bd es igual a la contraseña ingresada por el usuario, si no lo es se envia un mensaje de error al front-end
        if(usuario.contrasena !== contrasena){
            return res.status(401).send('Contraseña incorrecta');
        }
            //aqui se crea una sesion para el usuario que inicio sesion correctamente y se envia un mensaje de exito al front-end
        req.session.usuario = {
            id: usuario.id,
            nombre: usuario.nombre,
            correo: usuario.correo

        };

        res.send('Inicio de sesión exitoso');
    });
};
//se define la funcion cerrarSesion que destruye la sesion del usuario y envia un mensaje de exito al front-end
const cerrarSesion = (req, res) => {
    req.session.destroy((error) => {
        if(error){
            return res.status(500).send('Error al cerrar sesión');
        }
        //aqui se elimina la cookie de la sesion del usuario
        res.clearCookie('connect.sid');
        //y se manda un mensaje de exito al front-end
        res.send('Sesión cerrada exitosamente');
    });
};

//y aqui se exporta la funcion iniciarSesion y cerrarSesion para poder utilizarla en otros archivos
module.exports = { iniciarSesion, cerrarSesion };


