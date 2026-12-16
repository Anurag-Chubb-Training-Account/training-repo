import { Component, inject, signal } from '@angular/core';
import { Post, PostService } from '../post-service';

@Component({
  imports: [],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  postService = inject(PostService);

  posts = signal<Post[]>([]);
  message = signal<string>('');

  loadPosts(){
    this.postService.getPosts().subscribe({
      next: data => {
        this.posts.set(data);
        this.message.set('Posts loaded successfully');
      },
      error: err =>{
        console.log(err);
        this.message.set('Failed to load posts');
      }
    });
  }

  getPostById(id: number){
    this.postService.getPostById(id).subscribe({
      next: data => {
        console.log(data);
        this.message.set('Post Title: ' + data.title);
        
      },
      error: err=>{
        console.log(err);
        this.message.set('Failed to find post');
      }
    })
  }


  createPost(){
    let newPost = {
      title: 'New Post',
      body: 'This is a new post',
      userId: 13
    }

    this.postService.createPost(newPost).subscribe({
      next: data => {
        console.log(data);
        this.posts.update(p => [
          ...p.filter(u => u.id !== data.id),
          data
        ]);

        this.message.set('Post created successfully');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to create post');
      }
    })
  }

  updatePost(post: Post){
    let updatedPost = {...post, body: 'put body', title:'put title'};

    this.postService.updatePost(post.id, updatedPost).subscribe({
      next: data =>{
        this.posts.update(p => p.map(u => u.id === data.id ? data : u));
        this.message.set('Post updated successfully');
      },
      error: err => {
        console.log(err);
        this.message.set('Failed to update post');
      }
    })
  }

  updateTitle(post: Post){
    let updatedPost = {...post, title: 'patch title'};

    this.postService.updateTitle(post.id, updatedPost).subscribe({
      next: data => {
        this.posts.update(p => p.map(u => u.id === data.id ? data : u));

        this.message.set("Title updated successfully");
      },
      error: err => {
        console.log(err);
        this.message.set("Failed to update the title");
      }
    })
  }

  deletePost(id: number){
    this.postService.deletePost(id).subscribe({
      next: data => {
        console.log(data);
        this.posts.update(p => p.filter(u => u.id !== id));

        this.message.set("Deleted Post Id : " + id);
      },
      error: err => {
        console.log(err);
        this.message.set("Failed to delete the post");
      }
    })
  }
  
}
