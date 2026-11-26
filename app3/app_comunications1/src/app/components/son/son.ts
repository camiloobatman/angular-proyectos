import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-son',
  imports: [],
  templateUrl: './son.html',
  styleUrl: './son.css',
})
export class Son {
  //atributo que recibe informacion del componente padre
  @Input()
  public message: string = "";

//evento que permite enviar informacion al componente padre
@Output()
public notification: EventEmitter<string> = new EventEmitter<string>();

public sendEvent(): void {
  this.notification.emit("Hola desde el componente hijo");
}

}
