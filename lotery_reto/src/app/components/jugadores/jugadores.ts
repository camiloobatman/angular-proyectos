import { Component, input, output } from '@angular/core';
import { Jugador } from '../../models/jugador';

@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [],
  templateUrl: './jugadores.html',
  styleUrl: './jugadores.css'
})
export class Jugadores {
  // Input Signal que recibe la lista completa de jugadores desde el padre
  jugadoresList = input<Jugador[]>([]);

  // Output Signal para notificar la acción de verificar ganadores al componente padre
  onVerificar = output<void>();

  notificarVerificacion(): void {
    this.onVerificar.emit();
  }
}