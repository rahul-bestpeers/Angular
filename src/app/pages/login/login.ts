import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router) // why passing this in inject instead of import
  onLogin(){
    this.router.navigate(['pages/home']) // when api is hit and want to 
  }
}
