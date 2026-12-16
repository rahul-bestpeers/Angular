import { Component, signal } from '@angular/core';
import { form, FormField, required, minLength, email, FormRoot } from '@angular/forms/signals';
@Component({
  imports: [FormField, FormRoot],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  profileModel = signal({
    name: '',
    email: '',
    password: '',
  });

  profileForm = form(
    this.profileModel, //! Model
    (schemaPath) => {
      //! Validation
      (required(schemaPath.name, { message: 'Name is required' }),
        required(schemaPath.email, { message: 'Email is required' }),
        required(schemaPath.password, { message: 'Password is required' }),
        email(schemaPath.email, { message: 'Enter a valid email' }),
        minLength(schemaPath.email, 6, { message: 'Email length must be 6 atleast characters' }),
        minLength(schemaPath.name, 6, { message: 'Name length must be 6 atleast characters' }));
    },
    {
      //! submit form
      submission: {
        action: async (field) => {
          console.log('Forms filelds', field().value());
          alert('Registration Successfull');
        },
      },
    },
  );
}
