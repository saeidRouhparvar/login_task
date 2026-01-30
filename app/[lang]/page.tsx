'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const Home = () => {

  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      router.replace('/fa/login')
    }, 100);
  }, [router])

  return (
    <div></div>
  )
}

export default Home