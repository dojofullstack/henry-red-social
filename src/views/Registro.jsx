import { useState } from "react";
const Registro = () => {
    const [nombre, setNombre] = useState("hernando");
    const [email, setEmail] = useState("admin@gmail.com");
    const [password, setPassword] = useState("admin123");
    const [apellido, setApellido] = useState("perez");
    const [fechaNacimiento, setFechaNacimiento] = useState("2000-01-01");
    const [genero, setGenero] = useState("hombre");
    const [identificacion, setIdentificacion] = useState("");
    const [ingresosMensuales, setIngresosMensuales] = useState("");
    const [fechaVenta, setFechaVenta] = useState("");
    const [marca, setMarca] = useState("");
    const [modelo, setModelo] = useState("");
    const [precio, setPrecio] = useState("");
    const [year, setYear] = useState("");
    const [descuento, setDescuento] = useState("");
    const [metodoPago, setMetodoPago] = useState("");
    const [estadoPago, setEstadoPago] = useState("");
    const [vendedor, setVendedor] = useState("");   
    const [zidCode, setZidCode] = useState("");
    return (
        <div className="registro">
            <h1>Registro {apellido}</h1>
            <form action="https://webhook.site/0b6959bb-daf6-45a3-9251-dc4a4e96f951" method="POST">
                <input type="text" placeholder="nombre" value={nombre} name="nombre"
                    onChange={(e) => setNombre(e.target.value)} />
                <input type="text" placeholder="apellido" value={apellido} name="apellido"
                    onChange={(e) => setApellido(e.target.value)} />
                <input type="date" value={fechaNacimiento} name="fechaNacimiento"
                    onChange={(e) => setFechaNacimiento(e.target.value)} />
                <input type="text" placeholder="hombre o mujer" value={genero} name="genero"
                    onChange={(e) => setGenero(e.target.value)} />
                <input type="email" placeholder="email" value={email} name="email"
                    onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="password" value={password} name="password"
                    onChange={(e) => setPassword(e.target.value)} />
                <input type="number" placeholder="numero de identificacion" name="identificacion"
                    value={identificacion} onChange={(e) => setIdentificacion(e.target.value)} />
                <input type="number" placeholder="ingresos mensuales" name="ingresosMensuales"
                    value={ingresosMensuales} onChange={(e) => setIngresosMensuales(e.target.value)} />
                <input type="date" placeholder="fecha de venta" name="fechaVenta"
                    value={fechaVenta} onChange={(e) => setFechaVenta(e.target.value)} />
                <input type="text" placeholder="marca del vehiculo" name="marca"
                    value={marca} onChange={(e) => setMarca(e.target.value)} />
                <input type="text" placeholder="modelo del vehiculo" name="modelo"
                    value={modelo} onChange={(e) => setModelo(e.target.value)} />
                <input type="number" placeholder="precio del vehiculo" name="precio"
                    value={precio} onChange={(e) => setPrecio(e.target.value)} />
                <input type="number" placeholder="año del vehiculo" name="year"
                    value={year} onChange={(e) => setYear(e.target.value)} />
                <input type="number" placeholder="descuento del vehiculo" name="descuento"
                    value={descuento} onChange={(e) => setDescuento(e.target.value)} />
                <input type="text" placeholder="metodo de pago" name="metodoPago"
                    value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)} />
                <input type="text" placeholder="estado de pago" name="estadoPago"
                    value={estadoPago} onChange={(e) => setEstadoPago(e.target.value)} />
                <input type="text" placeholder="vendedor" name="vendedor"
                    value={vendedor} onChange={(e) => setVendedor(e.target.value)} />
                <input type="text" placeholder="zip code" name="zidCode"
                    value={zidCode} onChange={(e) => setZidCode(e.target.value)} />
                {/* ✅ type="button" evita que hagan submit del formulario */}
                <button type="button" onClick={() => setEmail("hernando@gmail.com")}>
                    cambiar email
                </button>
                <button type="button" onClick={() => setPassword("hernando1234")}>
                    cambiar contraseña
                </button>
                <button type="submit">
                    Registrarse
                </button>
            </form>
        </div>
    );
};
export default Registro;