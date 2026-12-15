import { Component, inject, OnInit, signal } from '@angular/core';
import { Shopping } from '../../service/shopping';
import { PostService } from '../../service/post-service';
import { Post } from '../../model/post';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  // protected shoppingService = inject(Shopping)
  private postService = inject(PostService);
  post$ = signal<Post[]>([]);
  /**
  The trailing $ sign in user$ is a naming convention called Finnish Notation
  it is purely a visual indicator for developers that the variable holds an Observable (or a stream of data) rather than a plain value.
   */
  loadPosts() {
    this.postService.getPosts().subscribe((data) => this.post$.set(data));
  }

  createPost() {
    const newPost: Omit<Post, 'id'> = {
      title: 'FROM POST METHOD',
      userId: 2,
      body: 'NEw post from create method',
    };
    this.postService.createPost(newPost).subscribe((data: any) => {
      this.post$.update((post) => [data, ...post]);
    });
  }

  updatePost(id: number) {
    const newPost: Post = {
      id,
      title: 'FROM Put METHOD',
      userId: 2,
      body: 'updated post from PUT method',
    };
    this.postService.updatePost(id, newPost).subscribe((data) => {
      this.post$.update((post) => post.map((i) => (i.id === id ? newPost : i)));
      // console.log(this.post$())
    });
  }
  deletePost(id: number) {
    this.postService.deletePost(id).subscribe((d) => {
      this.post$.update((post) => post.filter((i) => i.id !== id));
      // console.log(this.post$())
    });
  }

  ngOnInit(): void {
    this.loadPosts();
  }
}
