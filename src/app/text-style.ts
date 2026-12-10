import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appTextStyle]',
  exportAs: 'appTextStyle',
})
export class TextStyle {
  private elementRef = inject(ElementRef)
  constructor(){
    this.elementRef.nativeElement.style.color = 'orange'
    this.elementRef.nativeElement.style.fontWeight = 'bold'
  }
  changeStyle(){
    console.log("changestyle")
    this.elementRef.nativeElement.style.color = 'green'
    this.elementRef.nativeElement.style.fontWeight = 'bold'
  }
}
