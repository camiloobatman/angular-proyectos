import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-balota',
  imports: [],
  templateUrl: './balota.html',
  styleUrl: './balota.css'
})
export class Balota {
  @Input() public valor: number = 0;
}