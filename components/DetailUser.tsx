'use client'
import { useParams } from 'next/navigation'

const DetailUser = () => {
  const params = useParams()

  return (
    <div>
      <h1>Client : Ini adalah detail page user {params.id}</h1>
    </div>
  )
}

export default DetailUser
