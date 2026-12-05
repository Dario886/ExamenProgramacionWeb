const express = require('express');
const sesion = require('express-session');
const path = require('path');
const crypto = require('crypto');
//importo las rutas definidas en Rutas.js
const rutas = require('./routes/Rutas');

//creo la aplicacion de express y defino el puerto en el que se ejecutara
const app = express();
const PUERTO = 3000;

//aqui le permito a express poder recibir datos de formularios y json
app.use(express.urlencoded({ extended: true }));

//convierte el JSON en un objeto de JavaScript para poder manipularlo
app.use(express.json());


//configuro la sesion para que se pueda mantener la sesion del usuario iniciada
app.use(sesion({
    secret: crypto.randomBytes(64).toString('hex'),
    resave: false,
    saveUninitialized: false,
        //aca confguro al duracion de la cookie que serian 30 min
    cookie: {
        maxAge: 1000 * 60 * 30,
        httpOnly: true
    }
}));
//aqui le permito a express poder utilizar los archivos estaticos que se encuentran en la carpeta public
app.use(express.static(path.join(__dirname, '../frontend/public')));

//muestra la pagina de login cuando se accede a la ruta /
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/views/login.html'));
});


//esta linea protege la ruta /catalogo-pagina para que solo los usuarios que hayan iniciado sesion puedan acceder a ella, si no han iniciado sesion se redirige a la pagina de login
app.get('/catalogo-pagina', (req, res) => {
    //veririfica si el usuario ha iniciado sesion, si no ha iniciado sesion se redirige a la pagina de login
    if(!req.session.usuario) {
        return res.redirect('/');
    }
    //si el usuario ha iniciado sesion se muestra la pagina de catalogo
    res.sendFile(path.join(__dirname, '../frontend/views/catalogo.html'));
});

app.use('/', rutas);
//inicia el servidor en el puerto definido
app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
