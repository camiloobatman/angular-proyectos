// Decorador que convierte una clase en un servicio inyectable de Angular
import { Injectable } from '@angular/core';

// Modulo de Angular para hacer peticiones HTTP al backend
import { HttpClient } from '@angular/common/http';

// Tipo de dato de RxJS que representa un valor que llega en el futuro, por ser asincrono
import { Observable } from 'rxjs';

// Forma de los datos que llegan desde el formulario de registro
export interface Inscripcion {
  nombre: string;
  correo: string;
  tallerId: number;
}

// Marca la clase como servicio y la registra una sola vez para toda la app
@Injectable({
  providedIn: 'root'
})
export class InscripcionesService {

  // Direccion del backend donde vive la API de inscripciones
  private urlApi = 'http://localhost:3000/inscripciones';

  // Se inyecta HttpClient para poder hacer peticiones al backend
  constructor(private http: HttpClient) { }

  // Envia la inscripcion al backend, que valida el taller y la guarda en PostgreSQL
  registrar(datos: Inscripcion): Observable<any> {
    return this.http.post(this.urlApi, datos);
  }
}