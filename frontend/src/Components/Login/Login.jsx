import { FaUser, FaLock } from "react-icons/fa"
import { useState } from "react"

const Login = () => {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (event) => {
        event.preventDefault()
        alert("Enviando os dados: " + username + " - " + password)
    }

    return (
        <div className="w-112.5 bg-[rgba(255,255,255,0.15)] backdrop-blur-[10px] border-2 border-[rgba(255,255,255,0.2)] p-10 rounded-[10px]">
            <form onSubmit={handleSubmit}>

                <h1 className="text-center text-[30px] text-white">
                    Acesse o sistema
                </h1>

                <div className="relative w-full h-12.5 my-7.5 mx-auto">
                    <input
                        className="w-full h-full bg-transparent outline-none border-2 border-[rgba(255,255,255,0.2)] rounded-[40px] text-[16px] text-white px-11.25 py-5 placeholder:text-white"
                        type="email"
                        placeholder="E-mail"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <FaUser className="absolute right-6.25 top-1/2 -translate-y-1/2 text-[18px] text-white" />
                </div>

                <div className="relative w-full h-12.5 my-7.5 mx-auto">
                    <input
                        className="w-full h-full bg-transparent outline-none border-2 border-[rgba(255,255,255,0.2)] rounded-[40px] text-[16px] text-white px-11.25 py-5 placeholder:text-white"
                        type="password"
                        placeholder="Senha"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <FaLock className="absolute right-6.25 top-1/2 -translate-y-1/2 text-[18px] text-white" />
                </div>

                <div className="flex justify-between text-[14.5px] -mt-3.75 mb-3.75">
                    <label className="text-white flex items-center">
                        <input className="mr-1.25" type="checkbox" />
                        Lembre de mim
                    </label>
                    <a className="text-white no-underline hover:underline" href="#">
                        Esqueceu a senha?
                    </a>
                </div>

                <button
                    type="submit"
                    className="w-full h-12.5 bg-white border-none outline-none rounded-[40px] shadow-[0_0_10px_rgba(0,0,0,0.1)] cursor-pointer text-[16px] font-semibold"
                >
                    Entrar
                </button>

                <div className="text-[15px] text-center mt-5 mb-2.5">
                    <p>
                        Não tem uma conta?{" "}
                        <a className="text-white no-underline hover:underline" href="#">
                            Registrar-se
                        </a>
                    </p>
                </div>

            </form>
        </div>
    )
}

export default Login