import { Component, viewChild } from '@angular/core';
import { ViewChild, ElementRef } from '@angular/core';
import { SettingChild } from '../setting-child/setting-child';
import { TextStyle } from '../../text-style';

@Component({
  imports: [SettingChild, TextStyle],
  selector: 'app-setting',
  styleUrl: './setting.css',
  templateUrl: './setting.html',
})
export class Setting {
  private name = 'Rasmalai';
  private quantity = 10;
  private price = 25;

  // ! "!" mark tell angular that this variable is initialized by angular and elementref means email will hold reference to an element
  // this is to access element from dom element 
  @ViewChild('textViewChild') email! :ElementRef;

  // template refferal vaiables with VIEWCHILD
  focusInput(){
    this.email.nativeElement.focus()
  }

  //! avoid calling expensive method inside template file becoz angular may execute them multiple time during change detection
  //! for heavy or expensive better to handle logic in componenet file and then expose the result into the template. this avoid unnecessary calling of the methods.
  getMessage() {
    return 'Message from component method';
  }

  // Events

  //click event
  showMessage(e: Event) {
    console.log(e.target);
  }

  showMessageCustom(name: string) {
    console.log(name);
  }

  // input event
  inputMethod(e: Event) {
    const v = (e.target as HTMLInputElement).value;
    console.log(v);
  }

  // keypress
  keypressed(e: KeyboardEvent) {
    const v = e.key;
    console.log(v);
  }
  search() {
    console.log('inside search enter');
  }
  escape() {
    console.log('inside search escape');
  }

  // template referall vaiables
  showName(email:string){
    console.log(email)
  }

}
