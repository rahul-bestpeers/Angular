import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trucatePipe',
})
export class TrucatePipePipe implements PipeTransform {
  transform(value: string, limit: number = 30): string {
    if (value) {
      return value.length > 30 ? value.substring(0, limit) + '...' : value;
    }
    return '';
  }
}
