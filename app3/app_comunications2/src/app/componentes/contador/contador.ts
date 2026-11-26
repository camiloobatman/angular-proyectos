import { Component, signal } from '@angular/core';
import { Incrementar } from "../incrementar/incrementar";
import { Decrementar } from "../decrementar/decrementar";
import { Reiniciar } from "../reiniciar/reiniciar"; // 1. Importamos el componente

@Component({
  selector: 'app-contador',
  imports: [Incrementar, Decrementar, Reiniciar], // 2. Lo agregamos aquí
  templateUrl: './contador.html',
  styleUrl: './contador.css',
})
export class Contador {
  contador = signal(10);

  actulizarContador(nuevoValor: number): void {
    if (nuevoValor < 0) {
      this.contador.set(0);
    } else {
      this.contador.set(nuevoValor);
    }
  }
}