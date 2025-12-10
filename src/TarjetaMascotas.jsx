import React from "react";

function TarjetaMascotas( {nombre,edad} ) {

    return (
        <div>
            <h2>Tarjeta de la Mascota</h2>
            <h3>Nombre de la mascota: {nombre} </h3>
            <h3>Edad de la mascota: {edad} </h3>
            {edad >= 15 ? <p>Tu mascota es muy viejita</p> : <p>Tu mascota es joven</p>}
        </div>
    )
}

export default TarjetaMascotas;