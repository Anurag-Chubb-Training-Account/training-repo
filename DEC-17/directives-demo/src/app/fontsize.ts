import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appFontsize]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.fontSize.px]': "isHovered() ? (appFontsize() || '20') : null"
  }
})
export class Fontsize {
  appFontsize = input("20");

  isHovered = signal(false);  
}
