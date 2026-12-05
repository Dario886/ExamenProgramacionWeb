//se imoprta express para poder utilizar sus funciones y crear rutas
const express = require('express');
const router = express.Router();
//se importa AuthController y ProductoController para poder utilizar sus funciones en las rutas
const AuthController = require('../controllers/AuthController');
const ProductoController = require('../controllers/ProductoController');

//aqui se utilizan las funciones de AuthController y ProductoController para manejar las rutas /login, /catalogo y /logout
// se utilizan dos POST y un GET, el primero para iniciar sesion, el segundo para obtener el catalogo de productos y el tercero para cerrar sesion

router.post('/login', AuthController.iniciarSesion);//recibe los datos del formulario de inicio de sesion y los envia a la funcion iniciarSesion que se encuentra en AuthController.js
router.get('/catalogo', ProductoController.listarProductos);//recibe la peticion GET a la ruta /catalogo y la envia a la funcion listarProductos que se encuentra en ProductoController.js
router.post('/logout', AuthController.cerrarSesion);//recibe la peticion POST a la ruta /logout y la envia a la funcion cerrarSesion que se encuentra en AuthController.js
//con esto se exporta el router para poder utilizarlo en otros archivos
module.exports = router;
