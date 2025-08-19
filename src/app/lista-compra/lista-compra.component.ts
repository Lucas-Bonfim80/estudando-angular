import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista } from './itemlista';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compra',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compra.component.html',
  styleUrl: './lista-compra.component.scss'
})
export class ListaCompraComponent {

item: string = '';
lista: ItemLista[] = [];

addItem(){
  let itemlista = new ItemLista();
  itemlista.nome = this.item
  itemlista.id = this.lista.length + 1;

  this.lista.push(itemlista)

  this.item = ''
  console.log(this.lista)
}

itemComprado(ItemLista: ItemLista){
  ItemLista.comprado = !ItemLista.comprado;
}


limparLista(){
  this.lista = []
}

}
