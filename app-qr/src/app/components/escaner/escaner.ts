import { Component, signal } from '@angular/core';
import { ZXingScannerModule } from '@zxing/ngx-scanner';

@Component({
  selector: 'app-escaner',
  standalone: true,
  imports: [ZXingScannerModule],
  templateUrl: './escaner.html',
  styleUrl: './escaner.css'
})
export class Escaner {
  public resultadoEscaneo = signal<string>('');
  public camaraActiva = signal<boolean>(false);

  onCodeResult(result: string): void {
    this.resultadoEscaneo.set(result);
    this.camaraActiva.set(false);
  }

  toggleCamara(): void {
    this.camaraActiva.set(!this.camaraActiva());
  }
}