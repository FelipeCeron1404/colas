"use strict";
// Representa un vehículo que llega al taller para ser atendido.
class Vehiculo {
    constructor(placa, marca, modelo, cliente, servicio) {
        this.placa = placa.toUpperCase();
        this.marca = marca;
        this.modelo = modelo;
        this.cliente = cliente;
        this.servicio = servicio;
    }
    getPlaca() {
        return this.placa;
    }
    getMarca() {
        return this.marca;
    }
    getModelo() {
        return this.modelo;
    }
    getCliente() {
        return this.cliente;
    }
    getServicio() {
        return this.servicio;
    }
}
