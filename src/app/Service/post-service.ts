import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Post } from '../model/post';

@Service()
export class PostService {
  http = inject(HttpClient);
  public postUrl = `https://jsonplaceholder.typicode.com/posts`;

  getPosts() {
    return this.http.get<Post[]>(`${this.postUrl}?_limit=6`);
  }

  createPost(post: Omit<Post, 'id'>) {
    return this.http.post(`${this.postUrl}`, post);
  }

  updatePost(id: number, post: Post) {
    return this.http.put(`${this.postUrl}/${id}`, post);
  }
  deletePost(id: number) {
    return this.http.delete(`${this.postUrl}/${id}`);
  }
}
