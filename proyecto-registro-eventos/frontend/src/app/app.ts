import { Component, signal } from '@angular/core';
import { RegistroFormComponent } from './components/registro-form/registro-form.component';

// Componente raiz de la aplicacion, el primero que se carga
@Component({
  selector: 'app-root',
  // Se importa el formulario para poder usarlo en el html de este componente
  imports: [RegistroFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Titulo de la app, se genera automaticamente al crear el proyecto
  protected readonly title = signal('registro-eventos');
}