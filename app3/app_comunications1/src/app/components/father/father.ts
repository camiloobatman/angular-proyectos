import { Component } from '@angular/core';
import { Son } from '../son/son';

@Component({
  selector: 'app-father',
  imports: [Son],
  templateUrl: './father.html',
  styleUrl: './father.css',
})
export class Father {
//mensaje del padre al hijo 
public readonly MSN_INIT: string = "Hola desde el componente padre";
//prpiedad para almacenar el mensaje que llega del hijo
public message_received: string = "";

public receivedEvent(evento: string): void {

  this.message_received = evento;
}
}
