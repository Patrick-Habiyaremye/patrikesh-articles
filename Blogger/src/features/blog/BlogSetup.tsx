import { useState } from 'react'
import { useBlog } from './blogStore'

export function BlogSetup({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')

  const createBlog = useBlog((s: any) => s.createBlog)

  return (
    <div className="h-screen bg-indigo-400 p-6">
      <div className="text-center mt-30">
      <h1 className="text-3xl font-bold text-white mb-6">Create a Unique and beautiful blog</h1>
      <p className="font-bold mb-3">Enter a Blog title:</p>
      <input className="mb-3 text-white" placeholder="Blog title" onChange={(e) => setTitle(e.target.value)} />

      <p className="font-bold mb-3">Enter a Blog URL:</p>
      <input value={url} className="mb-3 text-white" placeholder="Blog url" onChange={(e) => setUrl(e.target.value)} />
      <p className="text-white mt-3 mb-3">Your blog address: <strong>{url}.blogspot.com</strong></p>
      <p className="font-bold mb-3">Enter Your Name:</p>
      <input value={name} className="text-white" placeholder="Patri kesh" onChange={(e) => setName(e.target.value)} />

      <div className="mt-10">
      <button onClick={() => setStep((s) => s - 1)} className="text-white bg-green-500 font-bold mr-2 px-4 py-2 rounded" >Prev</button>
        <button onClick={() => setStep(0)} className="text-white bg-green-500 font-bold mr-2 px-4 py-2 rounded" >Cancel</button>
        <button
            onClick={() => {
              createBlog({ title, url })
              onFinish()
            }} className="text-white bg-green-500 font-bold px-4 py-2 rounded"> Finish </button>
      </div>
      </div>
    </div>
  )
}