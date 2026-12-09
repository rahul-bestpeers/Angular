import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appTextStyle]',
})
export class TextStyle {
  private elementRef = inject(ElementRef)
  constructor(){
    this.elementRef.nativeElement.style.color = 'orange'
    this.elementRef.nativeElement.style.fontWeight = 'bold'
  }
}
