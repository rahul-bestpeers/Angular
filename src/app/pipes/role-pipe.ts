import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'role',
})
export class RolePipe implements PipeTransform {
  transform(value: string): unknown {
    // Record<string, string> -- this is a ts utitly mehtod for obj of key and value strings
    const roles: Record<string, string> = {
      developer: 'Software Developer',
      designer: 'UI/UX Designer',
      manager: 'Project Manager',
    };
    return roles[value] ?? value;
  }
}
