import { Component } from '@angular/core';
import { Balota } from './balota/balota';

@Component({
  selector: 'app-root',
  imports: [Balota],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public number1: number = 0;
  public number2: number = 0;
  public number3: number = 0;
  public number4: number = 0;
  public number5: number = 0;
  public numberWin: string = '';

  public getNumberPlaying(): number {
    let myNumber: number = Math.trunc(Math.random() * 9) + 1;
    if (myNumber < 0) myNumber = 0;
    return myNumber;
  }

  public playLotery(): void {
    this.number1 = this.getNumberPlaying();
    this.number2 = this.getNumberPlaying();
    this.number3 = this.getNumberPlaying();
    this.number4 = this.getNumberPlaying();
    this.number5 = this.getNumberPlaying();
    this.numberWin = `El número ganador es: ${this.number1} ${this.number2} ${this.number3} ${this.number4} ${this.number5}`;
  }
}