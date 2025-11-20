import React from "react";
import {useNavigate} from "react-router-dom"

function Login(){

    const navigate=useNavigate()
    function OnLogin(){
        localStorage.setItem("token","true")
        navigate("/dashboard")
    }
    return(
        <>
        <h1>
            Login page
        </h1>
        <button onClick={OnLogin}>Login</button>
        </>
    )
}
export default Login