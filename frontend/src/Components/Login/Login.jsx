import { FaUser, FaLock } from "react-icons/fa"

import { useState } from "react"

import "./Login.css"

const Login = () => {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = () => {
        event.preventDefault()

        alert("Enviando os dados: " + username + " - " + password)
    }

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h1>Acesse o sistema</h1>
                <div class = "input-field">
                    <input type="email" placeholder='E-mail' onChange={(e) => setUsername(e.target.value)} />
                    <FaUser className="icon" />
                </div>
                <div class = "input-field">
                    <input type="password" placeholder='Senha' onChange={(e) => setPassword(e.target.value)} />
                    <FaLock className="icon" />
                </div>
                <div className="recall-forget">
                    <label htmlFor="">
                        <input type="checkbox" />
                        Lembre de mim
                    </label>
                    <a href="#">Esqueceu a senha?</a>
                </div>

                <button>Entrar</button>

                <div className="signup-link">
                    <p>
                        Não tem uma conta? <a href="#">Registrar-se</a>
                    </p>
                </div>
            </form>
        </div>
    )
}

export default Login
