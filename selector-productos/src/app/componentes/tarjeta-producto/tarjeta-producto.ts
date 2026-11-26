import { Component, input, output } from '@angular/core';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-tarjeta-producto',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css'
})
export class TarjetaProducto {
  // Input obligatorio desde el padre
  producto = input.required<Producto>();
  
  // Output para notificar la selección al padre
  seleccionado = output<Producto>();

  seleccionar(): void {
    this.seleccionado.emit(this.producto());
  }
}