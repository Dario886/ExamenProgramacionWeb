//este archivos e encarga de comunicarse con la bd mediante la funcion obtenerProductos que se encuentra en Producto.js y devolver el catalogo de productos en formato JSON al front-end
//aqui importamos el modelo Producto.js para poder utilizar la funcion obtenerProductos que se encuentra en ese archivo
const Producto=require('../models/Producto');

//aqui creamos la funcion listarProductos que se encargara de manejar la peticion GET a la ruta /catalogo y devolver el catalogo de productos en formato JSON
const listarProductos=(req,res)=>{
    //se valida si hay una sesion activa, si no la hay se envia un mensaje de error al front-end
    if(!req.session.usuario){
        return res.status(401).send('debes de iniciar sesion para poder ver el catalogo');
    }
    Producto.obtenerProductos((error,resultados)=>{
        if(error){
            
            return res.status(500).send('Error al consultar el catalogo');
        }
        //envia los resultados de la consulta a la bd en formato JSON al front-end
        res.json(resultados);
    });
};

//exporta la funcion para poder utilizarla en otros archivos, en este caso se exporta para que pueda ser utilizada en routes.js
module.exports={listarProductos};
