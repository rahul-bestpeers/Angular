import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextStyle } from '../../text-style';

@Component({
  imports: [CommonModule, TextStyle],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  private isActive = true
  private textColor = 'blue'
  private users = ['Nancy', 'Prashant', 'Shashi', 'Rahul', 'Raj']
  private status ='inactive'
}
