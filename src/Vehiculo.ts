// Representa un vehículo que llega al taller para ser atendido.
class Vehiculo {
  private placa: string;
  private marca: string;
  private modelo: string;
  private cliente: string;
  private servicio: string;

  constructor(
    placa: string,
    marca: string,
    modelo: string,
    cliente: string,
    servicio: string
  ) {
    this.placa = placa.toUpperCase();
    this.marca = marca;
    this.modelo = modelo;
    this.cliente = cliente;
    this.servicio = servicio;
  }

  public getPlaca(): string {
    return this.placa;
  }

  public getMarca(): string {
    return this.marca;
  }

  public getModelo(): string {
    return this.modelo;
  }

  public getCliente(): string {
    return this.cliente;
  }

  public getServicio(): string {
    return this.servicio;
  }
}
