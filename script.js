function calcularPrecio(precioUnitario,cantidad){
    const total= precioUnitario= cantidad;
    return total;
}

function puedeReservar(tazaDisponibles){
    return tazaDisponibles > 0;
}
const botonReservar=document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function(){
    const tazasActuales = Number(contadorTazas.textContent);

    if(puedeReservar(tazasActuales)){
        contadorTazas.textContent= tazasActuales - 1;
        botonReservar.textContent= "Reserva Registrada"
        alert="Reserva Registrada"

    }else{
        botonReservar.textContent= "Sin Cupos";
        botonReservar.disabled = true;
    }
});
