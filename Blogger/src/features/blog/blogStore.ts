import { create } from 'zustand'
import { v4 as uuid } from 'uuid'


export type Blog = {
  title: string
  url: string
}

export type Post = {
  id: string
  title: string
  content: string
}

type BlogState = {
  blog: Blog | null
  posts: Post[]
  createBlog: (blog: Blog) => void
  addPost: (post: Omit<Post, 'id'>) => void
}

export const useBlog = create<BlogState>((set) => ({
  blog: null,
  posts: [],

  createBlog: (blog: Blog) => set({ blog }),

  addPost: (post: Omit<Post, 'id'>) =>
    set((state: any) => ({
      posts: [...state.posts, { ...post, id: uuid() }],
    })),
}))