
//este archivo sirve para consultar los usuarios guardados dentro de la bd
//esta linea permite que Usuario.js utilice la conexion creada en database.js
const conexion=require('./database');

//busca un correo por su correo en la bd y devuelve el resultado a traves de un callback
const buscarPorCorreo=(correo, callback)=>{

    const sql='SELECT * FROM usuario WHERE correo=?';

    conexion.query(sql, [correo], callback);
};

//exporta las funciones para poder utilizarlas en otros archivos
module.exports={buscarPorCorreo};

