import { useState } from 'react'
import { useAuth } from '../auth/authStore'
// import  LOGO  from './assets/kesh.jpg';


export function AuthPage({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState('')
  const login = useAuth((s) => s.login)
  const [error, setError] = useState('')

const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

  return (
    <>
  <div className="flex justify-between items-center mb-10 px-5 pt-6">
  <div>
    {/* <img src={LOGO} className="h-40 w-40" /> */}
    <h1 className="text-2xl text-yellow-500 font-bold">Blogger</h1>
  </div>
  <button className="text-white font-bold bg-yellow-500 px-3 py-2 rounded">LOGIN</button>
</div>
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-blue-500">Publish your passions, your way</h1>
      <h1 className="text-3xl font-bold mt-4 text-blue-500">Create Your Blog</h1>
      
      <input placeholder="Enter email" value={email}
        onChange={(e) => { setEmail(e.target.value) 
          setError('')}} className="border p-2" />
          {error && <p className="text-red-500 text-sm">{error}</p>}

      <button onClick={() => {
       if (!isValidEmail(email)) {
       setError("Invalid email format")
       return
           }
       login(email)
       onSuccess()
        }} className="text-white font-bold bg-yellow-500 px-3 py-2 rounded mt-6"> CREATE YOUR BLOG </button>
      </div>
    </>
  )
}