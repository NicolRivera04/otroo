import React, { useState, useEffect } from 'react';

function Pago() {

    const [Modo_Pago, setModo_Pago] = useState([]);

    useEffect(() => {
        getModoPago();
    }, []);

    async function getModoPago() {
        try {
            const res = await fetch("http://localhost:3000/api/modoPago");
            const data = await res.json();
            setModo_Pago(data);
        } catch (error) {
            console.error("Error obteniendo modos de pago:", error);
        }
    }

    const [num_pago, setNumeropago] = useState("");
    const [nombre, setNombre] = useState("");
    const [otros_detalles, setDetalles] = useState("");

    async function guardarModoPago(e) {
        e.preventDefault();

        await fetch("http://localhost:3000/api/modoPago", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nombre, otros_detalles })
        });

        getModoPago();
    }

    return (
        <div>
            <h2>Crear modelos</h2>
            <form onSubmit={guardarModoPago}>
                <input type="text" placeholder="Numero de Pago" onChange={(e) => setNumeropago(e.target.value)} />
                <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
                <input type="text" placeholder="Detalles" onChange={(e) => setDetalles(e.target.value)} />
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
                        <tr key={modo_pago.num_pago}>
                            <td>{modo_pago.num_pago}</td>
                            <td>{modo_pago.nombre}</td>
                            <td>{modo_pago.otros_detalles}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Pago;
