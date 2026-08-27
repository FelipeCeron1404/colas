"use strict";
// Instancia única de la cola que administra todo el taller.
const colaTaller = new ColaVehiculos();
// Referencias a los elementos del HTML.
const formulario = document.getElementById("formulario-vehiculo");
const inputPlaca = document.getElementById("placa");
const inputCliente = document.getElementById("cliente");
const inputMarca = document.getElementById("marca");
const inputModelo = document.getElementById("modelo");
const selectServicio = document.getElementById("servicio");
const contenedorCola = document.getElementById("contenedor-cola");
const contadorEspera = document.getElementById("contador-espera");
const mensajeEstado = document.getElementById("mensaje-estado");
const botonAtender = document.getElementById("btn-atender");
// Muestra un mensaje temporal de estado (éxito o error).
function mostrarMensaje(texto, tipo) {
    mensajeEstado.textContent = texto;
    mensajeEstado.className = `mensaje ${tipo}`;
    mensajeEstado.classList.remove("oculto");
}
// Valida los datos ingresados en el formulario.
function validarDatos(placa, cliente, marca, modelo) {
    if (!placa.trim() || !cliente.trim() || !marca.trim() || !modelo.trim()) {
        return "Todos los campos son obligatorios.";
    }
    const placaValida = /^[A-Za-z]{3}[0-9]{3}$/;
    if (!placaValida.test(placa.trim())) {
        return "La placa debe tener el formato ABC123.";
    }
    if (colaTaller.existePlaca(placa)) {
        return "Ya existe un vehículo en espera con esa placa.";
    }
    return null;
}
// Dibuja la cola completa en el HTML a partir del estado actual.
function renderizarCola() {
    const vehiculos = colaTaller.obtenerTodos();
    contenedorCola.innerHTML = "";
    if (vehiculos.length === 0) {
        contenedorCola.innerHTML = `<p class="cola-vacia">No hay vehículos en espera.</p>`;
    }
    else {
        vehiculos.forEach((vehiculo, indice) => {
            const tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta-vehiculo";
            if (indice === 0) {
                tarjeta.classList.add("es-frente");
            }
            if (indice === vehiculos.length - 1) {
                tarjeta.classList.add("es-final");
            }
            tarjeta.innerHTML = `
        ${indice === 0 ? '<span class="etiqueta">FRENTE</span>' : ""}
        <p class="placa">${vehiculo.getPlaca()}</p>
        <p>${vehiculo.getMarca()} ${vehiculo.getModelo()}</p>
        <p>${vehiculo.getCliente()}</p>
        <p class="servicio">${vehiculo.getServicio()}</p>
        ${indice === vehiculos.length - 1 ? '<span class="etiqueta">FINAL</span>' : ""}
      `;
            contenedorCola.appendChild(tarjeta);
            if (indice < vehiculos.length - 1) {
                const flecha = document.createElement("span");
                flecha.className = "flecha";
                flecha.textContent = "→";
                contenedorCola.appendChild(flecha);
            }
        });
    }
    contadorEspera.textContent = colaTaller.tamano().toString();
    botonAtender.disabled = colaTaller.estaVacia();
}
// Evento: agregar/encolar un vehículo.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const placa = inputPlaca.value;
    const cliente = inputCliente.value;
    const marca = inputMarca.value;
    const modelo = inputModelo.value;
    const servicio = selectServicio.value;
    const error = validarDatos(placa, cliente, marca, modelo);
    if (error) {
        mostrarMensaje(error, "error");
        return;
    }
    const nuevoVehiculo = new Vehiculo(placa, marca, modelo, cliente, servicio);
    colaTaller.encolar(nuevoVehiculo);
    mostrarMensaje(`Vehículo ${nuevoVehiculo.getPlaca()} agregado a la cola.`, "exito");
    formulario.reset();
    renderizarCola();
});
// Evento: atender/desencolar el siguiente vehículo.
botonAtender.addEventListener("click", () => {
    if (colaTaller.estaVacia()) {
        mostrarMensaje("No hay vehículos en espera para atender.", "error");
        return;
    }
    const vehiculoAtendido = colaTaller.desencolar();
    mostrarMensaje(`Se está atendiendo el vehículo ${vehiculoAtendido.getPlaca()}.`, "exito");
    renderizarCola();
});
// Estado inicial al cargar la página.
renderizarCola();
