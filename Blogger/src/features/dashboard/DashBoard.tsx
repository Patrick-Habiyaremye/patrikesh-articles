import { useBlog } from '../blog/blogStore'
import { useState } from 'react'

export type Post = {
  id: string
  title: string
  content: string
}
export function DashBoard({ goToNew }: { goToNew: () => void }) {
  const posts = useBlog((s: any) => s.posts)
  const blog = useBlog((s) => s.blog)
  const [search, setSearch] = useState('')

  const filteredPosts = posts.filter((p: any) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex h-screen">
      <div className="w-64 bg-gray-200 p-4 flex flex-col">
        <h1 className="text-2xl font-bold mt-4 mb-3">DASHBOARD</h1>
        <h1 className="text-xl font-bold mt-3  mb-6"> {blog?.title || 'My Blog'} </h1>
        <button onClick={goToNew}
          className="bg-orange-500 text-white font-bold px-2 py-2 rounded mb-6"> + NEW POSTS </button>
       <nav className="flex flex-col gap-4 text-gray-500">
        <span className="font-bold text-black">Posts</span>
        <span className="text-black font-bold">Comments</span>
       </nav>
      </div>

      
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b flex bg-white justify-end ">
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="border p-1 ml-50 rounded" placeholder="Search posts" />
          
        </div>
        
        
      {/* <ul className="mt-4">
        {posts.map((p: Post) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul> */}
       {/* <div className="p-6">
          <h2 className="text-lg font-bold mb-4">
            All Posts ({posts.length})
          </h2>

          {posts.length === 0 ? (
            <p>No posts yet</p>
          ) : (
            <div className="flex flex-col gap-4">
              {posts.map((p: any) => (
                <div
                  key={p.id}
                  className="bg-white p-4 rounded shadow"
                >
                  <h3 className="font-semibold">
                    {p.title || '(Untitled)'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Draft
                  </p>
                </div>
              ))}
            </div>
          )}
        </div> */}

        <div className="p-6 overflow-y-auto">
          <h2 className="text-lg font-bold mb-4">
            All Posts ({filteredPosts.length})
          </h2>

          {filteredPosts.length === 0 ? (
            <p>No posts yet</p>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredPosts.map((p: any) => (
                <div key={p.id} className="bg-white p-4 rounded shadow">
                  <h3 className="font-semibold">
                    {p.title || '(Untitled)'}
                  </h3>
                  <p className="text-sm text-gray-500">Draft</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
