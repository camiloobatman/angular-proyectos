import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { EventosService } from '../../services/eventos.service';
import { InscripcionesService } from '../../services/inscripciones.service';
import { NotificacionesService } from '../../services/notificaciones.service';
import { Taller } from '../../models/taller';

@Component({
  selector: 'app-registro-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-form.component.html',
  styleUrl: './registro-form.component.css'
})
export class RegistroFormComponent {

  // Lista de talleres que se muestra en el select
  talleres: Taller[] = [];

  // Formulario reactivo con sus tres campos y validaciones
  formulario: FormGroup;

  constructor(
    private fb: FormBuilder,
    private eventosService: EventosService,
    private inscripcionesService: InscripcionesService,
    private notificacionesService: NotificacionesService
  ) {
    // Se traen los talleres apenas se crea el componente
    this.talleres = this.eventosService.getTalleres();

    this.formulario = this.fb.group({
      nombre: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]],
      tallerId: ['', [Validators.required]]
    });
  }

  // Getters para acceder más fácil a cada campo desde el html
  get nombre() {
    return this.formulario.get('nombre');
  }

  get correo() {
    return this.formulario.get('correo');
  }

  get tallerId() {
    return this.formulario.get('tallerId');
  }

  onSubmit(): void {
    // Si el formulario no es válido se marcan los campos como tocados para mostrar errores
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.notificacionesService.mostrarError('Revisa los campos del formulario');
      return;
    }

    const datos = {
      nombre: this.formulario.value.nombre,
      correo: this.formulario.value.correo,
      tallerId: Number(this.formulario.value.tallerId)
    };

    // Se envia al backend y se espera la respuesta antes de notificar
    this.inscripcionesService.registrar(datos).subscribe({
      next: () => {
        this.notificacionesService.mostrarExito('Registro completado correctamente');
        this.formulario.reset();
      },
      error: (err) => {
        console.error('Error al registrar:', err);
        this.notificacionesService.mostrarError('No se pudo completar el registro');
      }
    });
  }
}