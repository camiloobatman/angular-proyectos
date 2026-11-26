import { Component } from '@angular/core';
import { Catalogo } from './componentes/catalogo/catalogo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Catalogo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}