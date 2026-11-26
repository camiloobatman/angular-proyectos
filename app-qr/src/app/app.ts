import { Component } from '@angular/core';
import { IonApp, IonContent } from '@ionic/angular';
import { Generador } from './components/generador/generador';
import { Escaner } from './components/escaner/escaner';

@Component({
  selector: 'app-root',
  standalone: true,
  // IonApp envuelve toda la app y IonContent da el area de scroll nativa de Ionic
  imports: [IonApp, IonContent, Generador, Escaner],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}