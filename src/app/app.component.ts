import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalculadoraComponent } from './calculadora/calculadora.component';
import { ListaCompraComponent } from './lista-compra/lista-compra.component';

@Component({
  selector: 'app-root',
  imports: [ListaCompraComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'conceitos-angular';
}
