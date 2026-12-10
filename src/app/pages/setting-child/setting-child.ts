import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-setting-child',
  styleUrl: './setting-child.css',
  templateUrl: './setting-child.html',
})
export class SettingChild {
  
  updateSettingChild(){
    console.log("Update setting child")
  }
}
