import React from "react";
import { Link } from "react-router-dom";
function Home(){
    return(
        <>
        <Link to="/login">Login</Link>
      <Link to="/dashboard">Dashboard</Link>
        </>
    )
}
export default Home