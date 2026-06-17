import { useState } from 'react'
import { AuthPage } from './features/auth/AuthPage'
import { BlogSetup } from './features/blog/BlogSetup'
import { DashBoard } from './features/dashboard/DashBoard'
import { NewPost } from './features/blog/NewPosts'


export default function App() {
  const [stage, setStage] = useState<'auth' | 'setup' | 'dashboard' | 'new'>('auth')

  if (stage === 'auth') return <AuthPage onSuccess={() => setStage('setup')} />
  if (stage === 'setup') return <BlogSetup onFinish={() => setStage('dashboard')}/>
  if (stage === 'dashboard') return <DashBoard goToNew={() => setStage('new')} />
  if (stage === 'new') return <NewPost back={() => setStage('dashboard')} />

  return null
}
