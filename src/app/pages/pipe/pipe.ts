import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { PostService } from '../../service/post-service';
import { User } from '../../interfaces/user';
import { TrucatePipePipe } from '../../pipes/trucate-pipe-pipe';
import { RolePipe } from '../../pipes/role-pipe';
@Component({
  imports: [CommonModule, TrucatePipePipe, RolePipe, JsonPipe],
  selector: 'app-pipe',
  styleUrl: './pipe.css',
  templateUrl: './pipe.html',
})
export class Pipe {
  constructor() {
    // this.userObj = null
  }
  // lowercase
  title = 'angular 22 learn';
  // uppercase
  title1 = 'ANGULAR 22 LEARN';

  // titlecase
  // turn first to uppercase and rest to lowercase
  title2 = 'angular';
  title3 = 'ANGULAR';
  title4 = 'ANGULAR LEARN FROM RAHUL';

  // pipe with signal
  rate = signal(10);
  quantity = signal(10);

  // pipe with computed
  totalCost = computed(() => this.quantity() * this.rate());

  // percent
  discount = 0.25;
  // slice
  arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  //! async Pipe
  // - when working with Observable
  public postService = inject(PostService);
  posts = this.postService.getPosts();

  //! currency Pipe
  price = 100;

  //! Date Pipe
  date = new Date();

  //! i18nPlural Pipe
  items = 0;

  //! i18nSelect Pipe
  gender = 'male';

  //! json pipe
  userObj: User | null = {
    // firstName: 'rahul',
    // lastName: 'bestpeers',
    // email: 'indore',
    // password: 'dfldks&#(',
    // isCheck: false,
  };

  // custom pipe
  description = signal('Angular is a statically type language');

  employes = [
    { id: 1, name: 'Saanvi', role: 'developer' },
    { id: 2, name: 'Navya', role: 'designer' },
    { id: 3, name: 'Pooja', role: 'manager' },
  ];
}
