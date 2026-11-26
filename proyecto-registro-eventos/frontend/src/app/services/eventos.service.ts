// Decorador que convierte una clase en un servicio inyectable de Angular
import { Injectable } from '@angular/core';

// Interfaz que define la forma de un taller (id, nombre, cupos)
import { Taller } from '../models/taller';

// Marca la clase como servicio y la registra una sola vez para toda la app
@Injectable({
  providedIn: 'root'
})
export class EventosService {

  // Lista fija de talleres disponibles para el semestre
  private talleres: Taller[] = [
    { id: 101, nombre: 'Introducción a Angular', cupos: 30 },
    { id: 102, nombre: 'Bases de Datos con PostgreSQL', cupos: 25 },
    { id: 103, nombre: 'Diseño UX/UI para Principiantes', cupos: 20 },
    { id: 104, nombre: 'Ciberseguridad Ofensiva', cupos: 15 },
    { id: 105, nombre: 'Inteligencia Artificial Aplicada', cupos: 40 }
  ];

  // Devuelve todos los talleres para mostrarlos en el select del formulario
  getTalleres(): Taller[] {
    return this.talleres;
  }

  // Busca un taller por su id, se usa para validar que el que llega del formulario exista
  getTallerPorId(id: number): Taller | undefined {
    return this.talleres.find(taller => taller.id === id);
  }
}