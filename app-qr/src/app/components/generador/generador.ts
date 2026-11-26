import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import QRCode from 'qrcode';
import JsBarcode from 'jsbarcode';

@Component({
  selector: 'app-generador',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './generador.html',
  styleUrl: './generador.css'
})
export class Generador {
  @ViewChild('barcodeCanvas') barcodeCanvas!: ElementRef;

  public textoIngresado = signal<string>('camilo.gomez@uniempresarial.edu.co');
  public qrDataUrl = signal<string>('');
  public mensajeError = signal<string>('');

  validarCorreo(email: string): boolean {
    const patron = /^[a-zA-Z0-9._%+-]+@uniempresarial\.edu\.co$/;
    return patron.test(email.trim());
  }

  async generarQR(): Promise<void> {
    try {
      const url = await QRCode.toDataURL(this.textoIngresado(), {
        width: 220,
        margin: 1,
        color: {
          dark: '#002060',
          light: '#FFFFFF'
        }
      });
      this.qrDataUrl.set(url);
    } catch (err) {
      console.error('Error al generar QR:', err);
    }
  }

  generarCodigoBarras(): void {
    if (!this.barcodeCanvas) return;
    try {
      JsBarcode(this.barcodeCanvas.nativeElement, this.textoIngresado(), {
        format: 'CODE128',
        lineColor: '#002060',
        background: 'transparent',
        height: 60,
        displayValue: false, // Oculta el texto interno diminuto de JsBarcode
        margin: 0
      });
    } catch (err) {
      console.error('Error al generar Código de Barras:', err);
    }
  }

  generarCodigos(): void {
    const correo = this.textoIngresado().trim();

    if (!this.validarCorreo(correo)) {
      this.mensajeError.set('El correo debe terminar en @uniempresarial.edu.co');
      this.qrDataUrl.set('');
      return;
    }

    this.mensajeError.set('');
    this.generarQR();
    setTimeout(() => this.generarCodigoBarras(), 100);
  }
}