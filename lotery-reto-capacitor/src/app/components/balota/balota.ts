import { Component, input } from '@angular/core';

@Component({
  selector: 'app-balota',
  standalone: true,
  imports: [],
  templateUrl: './balota.html',
  styleUrl: './balota.css'
})
export class Balota {
  // Refactorización usando input() signal
  valor = input<number>(0);
}