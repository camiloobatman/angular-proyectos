// Decorador que convierte una clase en un servicio inyectable de Angular
import { Injectable } from '@angular/core';

// Marca la clase como servicio y la registra una sola vez para toda la app
@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {

  // Alerta cuando el registro se guardó bien
  mostrarExito(mensaje: string): void {
    alert('Éxito: ' + mensaje);
  }

  // Alerta cuando algo falló en el proceso de inscripción
  mostrarError(mensaje: string): void {
    alert('Error: ' + mensaje);
  }
}