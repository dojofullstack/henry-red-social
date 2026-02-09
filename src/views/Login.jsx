import { useState } from "react";


const Login = () => {

    const [email, setEmail] = useState("admin@gmail.com");
    const [password, setPassword] = useState("admin123");

    console.log(email);
    


    return (
        <div className="login">
            <h1>Login</h1>


            <form action="">

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Iniciar sesión
                </button>

            </form>

            <h5>
                Email: {email}
            </h5>

            <h5>
                Password: {password}
            </h5>



            <hr />

            <button onClick={() => setEmail("henry@gmail.com") }>
                Cambiar email
            </button>

            <button onClick={() => setPassword("henry123")}>
                Cambiar contraseña
            </button>
        </div>
    )
}


export default Login;