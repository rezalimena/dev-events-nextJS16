'use client'

import { useRouter } from 'next/navigation'

const AddBook = () => {
  const router = useRouter()
  const newBookHandler = async () => {
    await fetch('http://localhost:3000/api/books', {
      method: 'POST',
      body: JSON.stringify({
        id: '4',
        name: 'New Book',
      }),
    })
    // router.refresh()
  }

  return (
    <button
      type="button"
      className="mt-2 cursor-pointer rounded-sm bg-green-300 p-2"
      onClick={newBookHandler}
    >
      Create Books
    </button>
  )
}

export default AddBook
