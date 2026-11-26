import { Component, signal } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { TarjetaProducto } from '../tarjeta-producto/tarjeta-producto';
import { ResumenCompra } from '../resumen-compra/resumen-compra';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [TarjetaProducto, ResumenCompra],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo {
  // Lista de productos gestionada con Signals e imágenes públicas
  productos = signal<Producto[]>([
    { 
      id: 1, 
      nombre: 'Laptop Gamer', 
      precio: 1200, 
      imagen: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300' 
    },
    { 
      id: 2, 
      nombre: 'Mouse Inalámbrico', 
      precio: 25, 
      imagen: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300' 
    },
    { 
      id: 3, 
      nombre: 'Teclado Mecánico', 
      precio: 80, 
      imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300' 
    },
    { 
      id: 4, 
      nombre: 'Monitor 24"', 
      precio: 180, 
      imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300' 
    }
  ]);

  productoSeleccionado = signal<Producto | null>(null);
  cantidadSeleccionada = signal<number>(1);

  onProductoSeleccionado(prod: Producto): void {
    this.productoSeleccionado.set(prod);
    this.cantidadSeleccionada.set(1);
  }
}