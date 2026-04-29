import { Button } from "bootstrap";
import React from "react";
import foto from "../assets/foto.jpg"

const Home= ({onRecargar})=>{
    return(
        <div className="container text-center mt-5">
            <h1> BIENVENIDOS</h1>
            <p>Proyecto con React JS</p>
            <button className= "btn btn-dark" onClick= {onRecargar}>Cargar</button>
        </div>
    );
};

export default Home;