import { Component, computed, signal } from '@angular/core';
import { studio } from '../../data/studio';
import { formatPrice, serviceMessage, whatsappLink } from '../../core/booking';
import type { CategoryId, Service } from '../../models/studio';

@Component({selector:'app-catalog',templateUrl:'./catalog.html'})
export class Catalog {
  protected readonly studio = studio;
  protected readonly active = signal<CategoryId>('all');
  protected readonly services = computed(() => studio.services.filter(s => this.active() === 'all' || s.category === this.active()));
  protected readonly price = formatPrice;
  protected select(id: CategoryId): void { this.active.set(id); }
  protected link(service: Service): string { return whatsappLink(studio.whatsapp,serviceMessage(service)); }
  protected illuminate(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !(event.currentTarget instanceof HTMLElement)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x',event.clientX-rect.left+'px');
    event.currentTarget.style.setProperty('--spot-y',event.clientY-rect.top+'px');
  }
}
