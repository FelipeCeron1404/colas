"use strict";
// Implementa y administra la cola de vehículos (FIFO).
// El arreglo interno es privado: nadie fuera de esta clase puede
// manipularlo directamente, solo a través de los métodos públicos.
class ColaVehiculos {
    constructor() {
        this.vehiculos = [];
    }
    // Agrega un vehículo al final de la cola.
    encolar(vehiculo) {
        this.vehiculos.push(vehiculo);
    }
    // Retira y retorna el vehículo que está en el frente de la cola.
    // Si la cola está vacía, retorna undefined.
    desencolar() {
        return this.vehiculos.shift();
    }
    // Retorna el vehículo que está en el frente sin retirarlo.
    verFrente() {
        return this.vehiculos[0];
    }
    estaVacia() {
        return this.vehiculos.length === 0;
    }
    tamano() {
        return this.vehiculos.length;
    }
    // Retorna una copia del arreglo para que el frontend pueda
    // dibujar la cola, sin exponer el arreglo real.
    obtenerTodos() {
        return [...this.vehiculos];
    }
    // Verifica si ya existe un vehículo en la cola con esa placa.
    existePlaca(placa) {
        const placaBuscada = placa.toUpperCase();
        return this.vehiculos.some((v) => v.getPlaca() === placaBuscada);
    }
}
