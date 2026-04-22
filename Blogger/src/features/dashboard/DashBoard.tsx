import { useBlog } from '../blog/blogStore'

export type Post = {
  id: string
  title: string
  content: string
}
export function DashBoard({ goToNew }: { goToNew: () => void }) {
  const posts = useBlog((s: any) => s.posts)
  const blog = useBlog((s) => s.blog)

  return (
    <div className="flex h-screen mt-4 ml-4">
      <div className="w-64 bg-gray-200 p-4 flex flex-col">
        <h1 className="text-2xl font-bold">DASHBOARD</h1>
        <h1 className="text-xl font-bold mt-3  mb-6"> {blog?.title || 'My Blog'} </h1>
        <button onClick={goToNew}
          className="bg-orange-500 text-white font-bold px-2 py-2 rounded mb-6"> + NEW POSTS </button>
       <nav className="flex flex-col gap-4 text-gray-500">
        <span className="font-bold text-black">Posts</span>
        <span className="text-black font-bold">Comments</span>
       </nav>
      </div>

      
      <div className="flex justify-between">
        <div className="">
          <input className="border p-1 ml-50 rounded" placeholder="Search posts" />
          
        </div>
        
        
      <ul className="mt-4">
        {posts.map((p: Post) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
      </div>
    </div>
  )
}
