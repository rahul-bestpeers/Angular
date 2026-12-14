import { Component, inject } from '@angular/core';
import { Shopping } from '../../service/shopping';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  protected shoppingService = inject(Shopping)
}
