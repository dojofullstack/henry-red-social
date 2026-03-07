import { useEffect, useState } from "react"




const Producto = () => {

    const [titleProducto, setTitleProducto] = useState("Producto");

    // crea unn state para guardar productos
    const [productos, setProductos] = useState([]);
    console.log(productos);

    // crea aqui una funcion flecha con el nombre saludar henry
    const saludarHenry = () => {
        console.log("Hola Henry");
        console.log("Hola Henry");
        console.log("Hola Henry");
        console.log("Hola Henry");
        console.log("Hola Henry");
        console.log("Hola Henry");
        console.log("Hola Henry");
    }


    // crea una funcion flecha co el nombre consultarProductos que haga una consulta a la api de productos de henry, y muestre los productos en consola
    const consultarProductos = () => {
        
        fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => setProductos(data.products));
         
    }


    // este hook solo se ejcuta 1 vez, despues de que el componente se monte, y ejecuta la funcion saludarHenry
    useEffect( saludarHenry, [] );


    useEffect( consultarProductos, [] );




  return (
    <div>
      <h1>{titleProducto}   </h1>


      {/* // agregar input  buscador de productos */}
      <input type="text" placeholder="Buscar producto" value={titleProducto} onChange={(e) => setTitleProducto(e.target.value)} />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOWvQCeyv-3VZ6oM-irqyPpSz1j2kQSkAOA&s" alt="" srcset="" />
    
        {/* // muestra los productos en una lista */}
        <ul>
            {productos.map( (producto) => (
                <>
                    <li key={producto.id}>{producto.title}</li>
                    {/* tambien mostrar imagenes */}
                    <img src={producto.thumbnail} alt={producto.title} />
                </>
            ))}
        </ul>
    
    </div>
  )
}

export default Producto