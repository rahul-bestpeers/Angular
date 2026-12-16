import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  //! ReactiveFormsModule is mandatory to import for reactive form else if not a standalone component have to import in root or shared module
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-form-2',
  styleUrl: './reactive-form-2.css',
  templateUrl: './reactive-form-2.html',
})
export class ReactiveForm2 {
  reactiveForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.reactiveForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.pattern('^[a-zA-z]+$')]],
      lastName: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.maxLength(12), Validators.email]],
      password: ['', [Validators.required]],
      isChecked: [''],
      address: this.fb.group({
        //! Nested Form using form builder
        city: [''],
        state: [''],
        pincode: [''],
      }),
      // ! FORM ARRAY allows us to add or remove field dynamically
      skills: this.fb.array([]),
    });

    // this.reactiveForm.controls['lastName'].disable();
  }

  // using getter method of class here
  get addRemoveSkills(): FormArray {
    return this.reactiveForm.get('skills') as FormArray;
  }

  // defining structure of form Array
  // this method generates new formgroup instance representing a single skill.
  newSkill(): FormGroup {
    return this.fb.group({
      skill: '',
      //! can add multiple fields here
      // experience:0
      // project:''
    });
  }

  addSkill() {
    this.addRemoveSkills.push(this.newSkill());
  }

  deleteSkill(idx: number) {
    this.addRemoveSkills.removeAt(idx);
  }

  onSubmit() {
    console.log('Form values', this.reactiveForm.value);
  }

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

  setPartialValues() {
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

    // this.reactiveForm.controls['lastName'].patchValue('SONI');
  }

  resetAllValues() {
    // this.reactiveForm.reset();
    this.reactiveForm.controls['lastName'].reset();
  }
}
