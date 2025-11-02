import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-horario',
  imports: [CommonModule],
  templateUrl: './horario.html',
  styleUrl: './horario.css',
})
export class Horario {
  horas: string[] = [];
  dias: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  constructor() {
    // Generar horas desde 7:00 AM hasta 10:00 PM
    for (let i = 7; i <= 22; i++) {
      this.horas.push(`${i}:00`);
    }
  }
}
