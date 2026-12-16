import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
}

@Service()
export class PostService {
    private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
    private http = inject(HttpClient);

    getPosts(){
        return this.http.get<Post[]>(this.apiUrl);
    }

    getPostById(id: number){
        return this.http.get<Post>(`${this.apiUrl}/${id}`);
    }

    createPost(post: Omit<Post, 'id'>) {
        return this.http.post<Post>(this.apiUrl, post);
    }

    updatePost(id: number, post: Post){
        return this.http.put<Post>(`${this.apiUrl}/${id}`, post);
    }

    updateTitle(id: number, post: Partial<Post>){
        return this.http.patch<Post>(`${this.apiUrl}/${id}`, post);
    }

    deletePost(id: number){
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
