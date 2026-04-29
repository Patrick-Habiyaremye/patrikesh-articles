import { useState } from 'react'
import { useBlog } from '../blog/blogStore'

export function NewPost({ back }: { back: () => void }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const addPost = useBlog((s) => s.addPost)

  return (
    <div className="h-screen flex flex-col">
      <div className="flex justify-between items-center p-4 border-b bg-white">
        <h1 className="font-bold text-lg">New Post</h1>

        <button
          onClick={() => {
            if (!title || !content) return
            addPost({ title, content })
            back()
          }}
          className="bg-orange-500 text-white px-4 py-2 rounded"
        >
          Publish
        </button>
      </div>

      <div className="flex-1 p-6 flex flex-col gap-4">
        <input
          className="text-2xl font-bold border-b p-2 outline-none"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="flex-1 border p-4 rounded outline-none"
          placeholder="Write your post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
    </div>
  )
}