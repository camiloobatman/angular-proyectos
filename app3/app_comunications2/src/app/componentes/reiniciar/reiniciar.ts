import { Component, output } from '@angular/core';

@Component({
  selector: 'app-reiniciar',
  imports: [],
  templateUrl: './reiniciar.html',
  styleUrl: './reiniciar.css',
})
export class Reiniciar {
  // Mismo nombre que usas en los otros componentes
  valorCambiado = output<number>();

  reiniciarContador(): void {
    this.valorCambiado.emit(0);
  }
}