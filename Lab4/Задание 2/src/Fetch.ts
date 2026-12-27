import { Api, CommentDTO, PostDTO } from './Api';

const api = new Api();

// Без ограничения возвращаем все совпадения. Для первых пяти передайте 5.
export async function getOddPosts(limit?: number): Promise<PostDTO[]> {
    const posts = await api.getPosts();
    return posts.filter(post => post.id % 2 !== 0).slice(0, limit);
}

export async function getEvenComments(limit?: number): Promise<CommentDTO[]> {
    const comments = await api.getComments();
    return comments.filter(comment => comment.id % 2 === 0).slice(0, limit);
}
