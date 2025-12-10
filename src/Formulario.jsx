import React from "react"
import { useState } from "react";

function Formulario( {setNombre,setEdad} ){
    

    const manejarCambioNombre = (evento) => {
        setNombre(evento.target.value);
    }
    const manejarCambioEdad = (evento) => {
        setEdad(evento.target.value);
    }

    return (
        <div>
            <form action="">
                <label htmlFor="nombre">Ingrese el nombre de la mascota</label>
                <input onChange={(evento)=> manejarCambioNombre(evento)} type="text" id="nombre" name="nombre"/>
                <label htmlFor="edad">Edad de la mascota</label>
                <input onChange={(evento)=> manejarCambioEdad(evento)} type="number" id="edad" name="edad"/>
            </form>
        </div>
    );
}

export default Formulario;