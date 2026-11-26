import { Component, input, model } from '@angular/core';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-resumen-compra',
  standalone: true,
  imports: [],
  templateUrl: './resumen-compra.html',
  styleUrl: './resumen-compra.css'
})
export class ResumenCompra {
  // Recibe el producto seleccionado desde el padre
  producto = input<Producto | null>(null);
  
  // Enlace bidireccional obligatorio para la cantidad (model signal)
  cantidad = model.required<number>();

  incrementar(): void {
    this.cantidad.update(c => c + 1);
  }

  decrementar(): void {
    if (this.cantidad() > 1) {
      this.cantidad.update(c => c - 1);
    }
  }
}