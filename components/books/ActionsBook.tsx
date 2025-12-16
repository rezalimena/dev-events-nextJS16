'use client'

import { useRouter } from 'next/navigation'

const ActionsBook = () => {
  const newBookHandler = async () => {
    const responseAPI = await fetch('http://localhost:3000/api/books', {
      method: 'POST',
      body: JSON.stringify({
        id: '4',
        name: 'New Book',
      }),
    })
    console.log(responseAPI)
  }

  const router = useRouter()
  const fetchBookHandler = async () => {
    router.refresh()
  }

  return (
    <>
      <button
        type="button"
        className="mt-2 cursor-pointer rounded-sm bg-green-300 p-2"
        onClick={newBookHandler}
      >
        Create Books
      </button>
      <br />
      <button
        className="mt-2 cursor-pointer rounded-sm bg-red-500 p-2"
        onClick={fetchBookHandler}
      >
        Fetch
      </button>
    </>
  )
}

export default ActionsBook
