import { CommonModule } from '@angular/common';
import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Swiche } from './components/swiche/swiche';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Swiche, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected qualification:number;
  constructor() {
    this.qualification = 3;
}
}
