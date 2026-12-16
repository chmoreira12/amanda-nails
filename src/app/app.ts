import { Component, signal } from '@angular/core';
import { studio } from './data/studio';
import { whatsappLink } from './core/booking';
import { Catalog } from './features/catalog/catalog';
import { Gallery } from './features/gallery/gallery';
import { Reviews } from './features/reviews/reviews';
@Component({selector:'app-root',imports:[Catalog,Gallery,Reviews],templateUrl:'./app.html'})
export class App {
  protected readonly studio=studio;
  protected readonly menuOpen=signal(false);
  protected readonly booking=whatsappLink(studio.whatsapp,'Oi, conheci o Amanda Nails e gostaria de saber mais sobre os serviços e horários.');
  protected readonly links=[{id:'inicio',label:'Início'},{id:'servicos',label:'Serviços'},{id:'galeria',label:'Galeria'},{id:'relatos',label:'Relatos'},{id:'contato',label:'Contato'}];
  protected closeMenu():void{this.menuOpen.set(false);}
}
