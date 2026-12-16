import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  //! ReactiveFormsModule is mandatory to import for reactive form else if not a standalone component have to import in root or shared module
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-form',
  styleUrl: './reactive-form.css',
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {
  reactiveForm: FormGroup;

  constructor() {
    this.reactiveForm = new FormGroup({
      firstName: new FormControl(''),
      lastName: new FormControl('soni'),
      email: new FormControl(''),
      password: new FormControl(),
      isChecked: new FormControl(),
      address: new FormGroup({
        //! Nested Form using FormGroup inside formgroup
        city: new FormControl(''),
        state: new FormControl(''),
        pincode: new FormControl(),
      }),
    });

    // ! to disable single field
    this.reactiveForm.controls['lastName'].disable();
  }

  /**
   * ngSubmit is an @Output() event emitted by Angular's NgForm
   * (and FormGroupDirective) directive, not a directive itself.
   * When you write (ngSubmit)="onSubmit()",
   * you are still using Angular's event binding syntax—just listening
   * to a directive's custom event instead of a raw DOM event.
   * */

  //! two way of to submit
  // 1.On Form call (ngSubmit)="onSubmit()" directive     [prefer]
  // 2 On Submit button (click)="onSubmit()" click event binding

  onSubmit() {
    console.log('Form values', this.reactiveForm.value);
  }

  //! TO disable submit button upon empty fied
  // 1.[disabled]="reactiveForm.invalid"
  // 2. valid property with not operator

  // ! setValue To set default value for all field

  setAllValues() {
    this.reactiveForm.setValue({
      firstName: 'Rahul',
      lastName: 'Soni',
      email: 'rajsoni9644@gmail.com',
      password: 'rahulsoni123',
      isChecked: true,
      address: {
        city: 'Bhopal',
        state: 'Madhya Pradesh',
        pincode: 462030,
      },
    });
  }

  // ! use patch for partial field default values update
  setPartialValues() {
    // ! to set default for multiple fields [all not mandatory]
    this.reactiveForm.patchValue({
      firstName: 'Rahul',
      // lastName: 'Soni',
      email: 'rajsoni9644@gmail.com',
      // password: 'rahulsoni123',
      isChecked: true,
      address: {
        city: 'Bhopal',
        // state: 'Madhya Pradesh',
        pincode: 462030,
      },
    });

    // ! to set default for single fields
    // this.reactiveForm.controls['lastName'].patchValue('SONI');
  }

  //! reset form
  resetAllValues() {
    // ! for all form field
    // this.reactiveForm.reset();
    // ! for single form field
    this.reactiveForm.controls['lastName'].reset();
  }
}
