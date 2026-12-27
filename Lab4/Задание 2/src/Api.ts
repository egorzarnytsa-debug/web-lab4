export interface PostDTO {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface CommentDTO {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

export interface UserDTO {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: { lat: string; lng: string };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

export class Api {
    basePath = 'https://jsonplaceholder.typicode.com/';

    async baseFetch<T>(
        url: string,
        method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' = 'GET',
        body?: Record<string, unknown>
    ): Promise<T> {
        const params: RequestInit = { method };
        if (body) {
            params.headers = { 'Content-Type': 'application/json' };
            params.body = JSON.stringify(body);
        }

        const response = await fetch(this.basePath + url, params);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }
        return response.json();
    }

    getPosts(): Promise<PostDTO[]> {
        return this.baseFetch<PostDTO[]>('posts');
    }

    getPostByPostId(postId: number): Promise<PostDTO> {
        return this.baseFetch<PostDTO>(`posts/${postId}`);
    }

    async createPost(post: PostDTO): Promise<{ id: number }> {
        const { id } = await this.baseFetch<PostDTO>('posts', 'POST', { ...post });
        return { id };
    }

    getComments(): Promise<CommentDTO[]> {
        return this.baseFetch<CommentDTO[]>('comments');
    }

    getCommentByCommentId(commentId: number): Promise<CommentDTO> {
        return this.baseFetch<CommentDTO>(`comments/${commentId}`);
    }

    getUsers(): Promise<UserDTO[]> {
        return this.baseFetch<UserDTO[]>('users');
    }
}
