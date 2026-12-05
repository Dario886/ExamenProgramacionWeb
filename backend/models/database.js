//este archivo permite quie Node.js se comunique con la bd login
const mysql=require('mysql2');
//configuracion de la conexion con Mysql
const conexion=mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'login'
});
//conexion con la bd
conexion.connect((error)=>{
    if(error){
        console.log('Error al conectar con mysql', error);
        return;
    }
    console.log('Conexion exitosa a mysql');
});
//exporta la conexion para poder utilizarla en otros archivos
module.exports=conexion;