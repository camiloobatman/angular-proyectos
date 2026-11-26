import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Balota } from './components/balota/balota';
import { Jugadores } from './components/jugadores/jugadores';
import { Jugador } from './models/jugador';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Balota, Jugadores],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Signals para manejar el estado de las balotas y resultados
  number1 = signal<number>(0);
  number2 = signal<number>(0);
  number3 = signal<number>(0);
  number4 = signal<number>(0);
  number5 = signal<number>(0);
  numberWin = signal<string>('');
  
  // Lista de ganadores encontrados y control de visibilidad
  ganadores = signal<Jugador[]>([]);
  mostrarGanadores = signal<boolean>(false);

  // Arreglo de jugadores registrados
  listaJugadores: Jugador[] = [
    { nombres: 'Camilo', apellidos: 'Gómez', numeroJugado: '1 2 5 7 3' },
    { nombres: 'Kellyn', apellidos: 'Delgado', numeroJugado: '7 7 7 7 2' },
    { nombres: 'Juan', apellidos: 'Pérez', numeroJugado: '0 1 2 3 4' },
    { nombres: 'María', apellidos: 'Rodríguez', numeroJugado: '5 5 5 5 5' },
    { nombres: 'Emily', apellidos: 'Cataño', numeroJugado: '8 8 8 8 8' }
  ];

  private getNumberPlaying(): number {
    let myNumber = Math.trunc(Math.random() * 9 - 1) + 1;
    return myNumber < 0 ? 0 : myNumber;
  }

  playLotery(): void {
    // 20% de probabilidad de que gane uno de los 4 jugadores
    const forzarGanador = Math.random() < 0.20;

    if (forzarGanador) {
      // Elegir uno de los jugadores registrados al azar
      const indiceAleatorio = Math.floor(Math.random() * this.listaJugadores.length);
      const jugadorGanador = this.listaJugadores[indiceAleatorio];
      const digitos = jugadorGanador.numeroJugado.split(' ').map(Number);

      this.number1.set(digitos[0]);
      this.number2.set(digitos[1]);
      this.number3.set(digitos[2]);
      this.number4.set(digitos[3]);
      this.number5.set(digitos[4]);
    } else {
      // Generar números 100% aleatorios entre 0 y 9
      this.number1.set(this.getNumberPlaying());
      this.number2.set(this.getNumberPlaying());
      this.number3.set(this.getNumberPlaying());
      this.number4.set(this.getNumberPlaying());
      this.number5.set(this.getNumberPlaying());
    }

    const resultadoStr = `${this.number1()} ${this.number2()} ${this.number3()} ${this.number4()} ${this.number5()}`;
    this.numberWin.set(`El número ganador es: ${resultadoStr}`);
    
    // Ocultar resultados anteriores hasta dar clic en verificar
    this.mostrarGanadores.set(false);
  }

  identificarGanadores(): void {
    const resultadoActual = `${this.number1()} ${this.number2()} ${this.number3()} ${this.number4()} ${this.number5()}`;
    const filtrados = this.listaJugadores.filter(j => j.numeroJugado === resultadoActual);
    
    this.ganadores.set(filtrados);
    this.mostrarGanadores.set(true);
  }
}