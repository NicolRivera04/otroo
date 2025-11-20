//
import React, { useState, useEffect } from 'react';

function Pago() {

    const [Modo_Pago, setModo_Pago] = useState([]);
    useEffect(() => {
        getModoPago();
    });
    async function getModoPago() {
        await fetch("http://localhost:3000/modo_pago"),{
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        }.then(response => response.json())
        .then(data => setModo_Pago(data));
    }

    const [num_pago, setNumeropago] = useState("");
    const [nombre, setNombre] = useState("");
    const [detalles, setDetalles] = useState("");

async function guardarModoPago() {
    e.preventDefault();
    await fetch("http://localhost:3000/modo_pago", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({num_pago, nombre, detalles})
    })
}

async function guardarModoPago() {
    e.preventDefault();
    await fetch(`http://localhost:3000/api/modo_pago/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({num_pago, nombre, detalles})
    });
    getModoPago();
}


    return (
        <div>
            <h2>Crear modelos</h2>
            <form onSubmit={guardarModoPago}>
            <input type="text" placeholder="Numero de Pago" onChange={(event) => setNumeropago(event.target.value)} />
            <input type="text" placeholder="Nombre" onChange={(event) => setNombre(event.target.value)} />
            <input type="text" placeholder="Detalles" onChange={(event) => setDetalles(event.target.value)} />
            <button type="submit">Crear</button>
            </form>

            <h1>Listar Modo_pago</h1>
            <table>
                <thead>
                    <tr>
                        <th>Numero de Pago</th>
                        <th>Nombre</th>
                        <th>Detalles</th>
                    </tr>   
                </thead>
                <tbody>
                    {Modo_Pago.map((modo_pago) => (  
                        <tr>
                            <td>{modo_pago.num_pago}</td>
                            <td>{modo_pago.nombre}</td>
                            <td>{modo_pago.detalles}</td>
                        </tr>  
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Pago;