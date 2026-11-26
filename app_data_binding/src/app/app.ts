import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms'; //

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule], //[cite: 2]
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title?: string;
  protected textP?: string;
  protected age: number = 18;

  constructor() {
    this.title = "Data Binding";
    this.textP = "texto prueba";
  }

  protected metodoClick(): void {
    alert("hola luis");
    console.info("hola sara");
  }
}