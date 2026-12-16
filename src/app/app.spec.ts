import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { studio } from './data/studio';
import { formatPrice, serviceMessage, whatsappLink } from './core/booking';
describe('Amanda Nails', () => {
  beforeEach(async () => { await TestBed.configureTestingModule({ imports: [App] }).compileComponents(); });
  it('renders the brand and all navigation sections', async () => {
    const fixture=TestBed.createComponent(App); await fixture.whenStable();
    const page=fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('h1').length).toBe(1);
    for(const id of ['inicio','servicos','galeria','relatos','contato']) expect(page.querySelector('#'+id)).not.toBeNull();
  });
  it('lists every service with its price and exact WhatsApp message', async () => {
    const fixture=TestBed.createComponent(App); await fixture.whenStable();
    const cards=Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.service-card'));
    expect(cards.length).toBe(studio.services.length);
    cards.forEach((card,i)=>{ const service=studio.services[i]; const url=new URL(card.href); expect(url.origin).toBe('https://wa.me'); expect(url.pathname).toBe('/'+studio.whatsapp); expect(url.searchParams.get('text')).toBe(serviceMessage(service)); expect(card.textContent).toContain(formatPrice(service.price)); });
  });
  it('filters the catalog and restores all services',async()=>{
    const fixture=TestBed.createComponent(App); await fixture.whenStable();
    const page=fixture.nativeElement as HTMLElement;
    const filters=Array.from(page.querySelectorAll<HTMLButtonElement>('.filters button'));
    filters.find(b=>b.textContent?.includes('Gel'))!.click(); await fixture.whenStable();
    expect(page.querySelectorAll('.service-card').length).toBe(studio.services.filter(s=>s.category==='gel').length);
    expect(page.querySelectorAll('.filters button[aria-pressed="true"]').length).toBe(1);
    filters[0].click();await fixture.whenStable();expect(page.querySelectorAll('.service-card').length).toBe(studio.services.length);
  });
  it('labels demo prices, photos and example reviews',async()=>{
    const fixture=TestBed.createComponent(App);await fixture.whenStable();
    const page=fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.photo-tile').length).toBe(studio.gallery.length);
    expect(page.querySelectorAll('.review-card').length).toBe(studio.reviews.length);
    expect(page.querySelector('#relatos')?.textContent).toContain('Relatos fictícios');
    expect(page.querySelector('#galeria')?.textContent).toContain('não representam trabalhos');
    expect(page.querySelector('#servicos')?.textContent).toContain('Valores e tempos ilustrativos');
  });
  it('opens and closes mobile navigation',async()=>{
    const fixture=TestBed.createComponent(App);await fixture.whenStable();
    const page=fixture.nativeElement as HTMLElement;
    const button=page.querySelector<HTMLButtonElement>('.menu-toggle')!;
    button.click();await fixture.whenStable();expect(button.getAttribute('aria-expanded')).toBe('true');
    page.querySelector<HTMLAnchorElement>('nav a[href="#servicos"]')!.click();await fixture.whenStable();expect(button.getAttribute('aria-expanded')).toBe('false');
  });
  it('builds the requested message and rejects invalid phone numbers',()=>{
    expect(serviceMessage(studio.services[0])).toBe('Oi, vi seu catálogo e tenho interesse em "Manicure clássica", no valor de R$ 35,00.');
    expect(new URL(whatsappLink(studio.whatsapp,'Olá!')).searchParams.get('text')).toBe('Olá!');
    expect(()=>whatsappLink('abc','teste')).toThrow();
  });
});
