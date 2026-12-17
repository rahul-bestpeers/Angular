import { Component, ViewChild, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../../interfaces/user';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-template-driven-form',
  styleUrl: './template-driven-form.css',
  templateUrl: './template-driven-form.html',
})
export class TemplateDrivenForm implements OnInit {
  userObj: User = {};

  // is being initiated either by constructor or ngOnInit now if we want to set inital value
  // when component is initialzed then will use lifecycle hook ngOnInit by implementing OnInit class
  ngOnInit(): void {
    // this.userObj = {
    //   firstName: 'Rahul',
    //   lastName: 'soni',
    //   email: 'rsoni@bestpeers.in',
    //   password: '12345',
    //   isCheck: true,
    // };
  }

  // two way to get the value from form
  // - two way data binding usnig NgModel =         [(ngModel)]="userObj.firstName"
  // - setting value using template reference variable

  onSubmit(userForm: NgForm) {
    console.log('FOrm data', userForm.value);
  }

  // in setValue we have to set ALL values
  setAllValues(userForm: NgForm) {
    let obj = {
      firstName: 'Rahul',
      lastName: 'soni',
      email: 'rsoni@bestpeers.in',
      password: '12345',
      isCheck: true,
    };

    userForm.setValue(obj);
    // or;
    // userForm.form.setValue(obj);
  }

  //!  either pass userForm template ref in the method or define it here like
  //! @ViewChild('userForm') userForm!: NgForm;
  // ! and then then use
  //! this.userForm.form.patchValue({ firstName: 'Ada'});
  // ! setting.ts

  // in patch we can set partial fields
  setPartialValues(userForm: NgForm) {
    let obj = {
      firstName: 'Rahul',
      lastName: 'soni',
      email: 'rsoni@bestpeers.in',
    };
    userForm.form.patchValue(obj);
  }

  resetAllValues(userForm: NgForm) {
    userForm.reset();
    // or
    // userForm.resetForm()
  }
}


// novalidate attribute is useful for:
// 1. Custom Validation: Disable browser validation for custom JavaScript validation.
// 2. Server-Side Validation: Bypass client-side validation for server-side checks.
// 3. Progressive Enhancement: Fallback for older browsers without HTML5 validation.