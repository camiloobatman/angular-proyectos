# Aplicación Lector y Generador QR / Barras - Uniempresarial

Aplicación híbrida para la generación y lectura de códigos QR y de barras, desarrollada con Angular, Node.js, Ionic Framework y Capacitor para despliegue en Android.

---

## 1. Guía de Instalación de Ionic

Para configurar el entorno de trabajo con Ionic en la máquina local, sigue estos pasos:

### Prerrequisitos
- Node.js (versión 18 o superior).
- Angular CLI instalado globalmente.

### Paso 1: Instalación global de Ionic CLI
Ejecuta el siguiente comando en la terminal (PowerShell o CMD):

npm install -g @ionic/cli

### Paso 2: Verificación de la instalación
Confirma que la CLI se instaló correctamente ejecutando:

ionic --version

---

## 2. Migración e Integración de Ionic en la App

La integración de Ionic sobre la estructura existente de Angular se realizó mediante los siguientes comandos y configuraciones:

1. Instalación de paquetes de Ionic para Angular:
   npm install @ionic/angular @ionic/angular-toolkit

2. Inicialización de Ionic en el proyecto:
   ionic init

3. Importación de estilos globales en src/styles.css:
   @import "@ionic/angular/css/core.css";
   @import "@ionic/angular/css/normalize.css";
   @import "@ionic/angular/css/structure.css";
   @import "@ionic/angular/css/typography.css";
   @import "@ionic/angular/css/padding.css";
   @import "@ionic/angular/css/float-elements.css";
   @import "@ionic/angular/css/text-alignment.css";
   @import "@ionic/angular/css/display.css";

4. Configuración de componentes Standalone en src/app/app.config.ts:
   import { provideIonicAngular } from '@ionic/angular/standalone';

   export const appConfig: ApplicationConfig = {
     providers: [
       provideIonicAngular({})
     ]
   };

---

## 3. Comandos de Ejecución y Despliegue

### Despliegue Local (Web)
Para iniciar el servidor de desarrollo:
npm start

### Sincronización con Android Studio
Para compilar y pasar la app a la plataforma Android:

1. Generar la compilación web:
   npm run build

2. Sincronizar los assets con Capacitor:
   npx cap sync android

3. Abrir el proyecto en Android Studio:
   npx cap open android