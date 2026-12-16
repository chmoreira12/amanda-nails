import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { studio } from '../../data/studio';
@Component({selector:'app-gallery',templateUrl:'./gallery.html'})
export class Gallery {
  protected readonly photos = studio.gallery;
  protected readonly selected = signal(0);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private opener?: HTMLElement;
  protected open(index:number,event:MouseEvent):void {
    this.selected.set(index);
    this.opener = event.currentTarget as HTMLElement;
    this.dialog()?.nativeElement.showModal();
  }
  protected close():void { this.dialog()?.nativeElement.close(); }
  protected restoreFocus():void { this.opener?.focus(); }
  protected move(delta:number):void { this.selected.update(i => (i+delta+this.photos.length)%this.photos.length); }
  protected key(event:KeyboardEvent):void {
    if (event.key==='ArrowLeft'||event.key==='ArrowRight') { event.preventDefault(); this.move(event.key==='ArrowLeft'?-1:1); }
  }
}
