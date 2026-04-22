import { useBlog } from '../blog/blogStore'

export type Post = {
  id: string
  title: string
  content: string
}
export function DashBoard({ goToNew }: { goToNew: () => void }) {
  const posts = useBlog((s: any) => s.posts)

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Dashboard</h1>

      <div className="flex gap-4 mt-4">
        <button>Posts</button>
        <button>Comments</button>
        <button onClick={goToNew}>New Post</button>
      </div>

      <ul className="mt-4">
        {posts.map((p: Post) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  )
}