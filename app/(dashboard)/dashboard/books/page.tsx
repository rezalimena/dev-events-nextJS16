import ActionsBook from '@/components/books/ActionsBook'
import AddBook from '@/components/books/AddBook'
const BooksPage = async () => {
  const responseAPI = await (
    await fetch('http://localhost:3000/api/books', {
      // next: { revalidate: 10 },
      next: { tags: ['books'] },
    })
  ).json()

  return (
    <div>
      <ul>
        {responseAPI.map((book: any) => (
          <li key={book.id}>{book.name}</li>
        ))}
      </ul>
      <ActionsBook />
    </div>
  )
}

export default BooksPage
