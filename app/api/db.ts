declare global {
  var books: { id: number; name: string }[] | undefined;
}

const books =
  global.books ||
  (global.books = [
    { id: 1, name: "Book 1" },
    { id: 2, name: "Book 2" },
    { id: 3, name: "Book 3" },
  ]);
export default books;
