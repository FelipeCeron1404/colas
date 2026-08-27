// Implementa y administra la cola de vehículos (FIFO).
// El arreglo interno es privado: nadie fuera de esta clase puede
// manipularlo directamente, solo a través de los métodos públicos.
class ColaVehiculos {
  private vehiculos: Vehiculo[] = [];

  // Agrega un vehículo al final de la cola.
  public encolar(vehiculo: Vehiculo): void {
    this.vehiculos.push(vehiculo);
  }

  // Retira y retorna el vehículo que está en el frente de la cola.
  // Si la cola está vacía, retorna undefined.
  public desencolar(): Vehiculo | undefined {
    return this.vehiculos.shift();
  }

  // Retorna el vehículo que está en el frente sin retirarlo.
  public verFrente(): Vehiculo | undefined {
    return this.vehiculos[0];
  }

  public estaVacia(): boolean {
    return this.vehiculos.length === 0;
  }

  public tamano(): number {
    return this.vehiculos.length;
  }

  // Retorna una copia del arreglo para que el frontend pueda
  // dibujar la cola, sin exponer el arreglo real.
  public obtenerTodos(): Vehiculo[] {
    return [...this.vehiculos];
  }

  // Verifica si ya existe un vehículo en la cola con esa placa.
  public existePlaca(placa: string): boolean {
    const placaBuscada = placa.toUpperCase();
    return this.vehiculos.some((v) => v.getPlaca() === placaBuscada);
  }
}
