import barbie from "./assets/barbie.jpg";

function TarjetaPelicula({cantEntradas}){
    const precioEntrada = 15000
    return (
    <>
    <h2>Barbie</h2>
    <p>Ella es lo más.</p>
    <img src={barbie} alt="" style={{width:"40%"}}/>
    <p><b>Precio de entrada: ${precioEntrada}</b></p>
    {
        typeof cantEntradas === "number" && (cantEntradas>0
        ? <p><b>Precio Total: ${precioEntrada*cantEntradas}</b></p>
        : <p><b>Precio Total $0</b></p>
        )
    }
    </>
    )
}

export default TarjetaPelicula