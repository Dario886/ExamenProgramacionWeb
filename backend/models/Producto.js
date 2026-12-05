//este archivo es casi lo mismo que Usuario.js pero en este caso sirve para consultar los productos guardados detro de la tabla catalogo de la bd
//esta linea permite que Usuario.js utilize la conexion creada en database.js
const conexion = require('./database');
//esta funcion obtiene todos los productos de la tabla catalogo y devuelve el resultado a traves de un callback
const obtenerProductos = (callback) => {
    const sql = 'SELECT * FROM catalogo';
    conexion.query(sql, callback);
};
//aqui se exporta la funcion para poder utilizarla en otros archivos
module.exports = { obtenerProductos };
