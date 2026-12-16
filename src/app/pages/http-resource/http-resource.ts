import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../../service/post-service';
import { Post } from '../../model/post';
import { httpResource } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-http-resource',
  styleUrl: './http-resource.css',
  templateUrl: './http-resource.html',
})
export class HttpResource {
  private postService = inject(PostService);

  // ! only get api is different rest PUT,POST,Delete are still using
  // ! the same api functionality of httpclient that is in contact.ts
  // ! only post$ is replace by  postResource.

  postResource = httpResource<Post[]>(() => {
    return this.postService.postUrl;
  });

  loadPost() {
    this.postResource.reload();
  }

  createPost() {
    const newPost = {
      title: 'New Post',
      body: 'Post from resource api',
      userId: 3,
    };
    this.postService
      .createPost(newPost)
      .subscribe((data: any) => this.postResource.update((item) => [data, ...(item ?? [])]));
  }

  updatePost(id: number) {
    const newPost = {
      title: 'Update Post',
      body: 'Post Update from resource api',
      userId: 3,
      id,
    };
    this.postService.updatePost(id, newPost).subscribe((d: any) =>
      this.postResource.update((data) => {
        return (data ?? []).map((item) => (item.id === id ? newPost : item));
      }),
    );
  }

  deletePost(id: number) {
    this.postService.deletePost(id).subscribe((d: any) =>
      this.postResource.update((data) => {
        return (data ?? []).filter((item) => item.id !== id);
      }),
    );
  }
}
