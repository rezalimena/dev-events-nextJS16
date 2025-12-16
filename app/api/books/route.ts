import books from "@/app/api/db";
import { revalidateTag } from "next/cache";

export async function GET() {
  return Response.json(books);
}

export async function POST(request: Request) {
  const book = await request.json();
  books.push(book);
  revalidateTag("books", "page");

  return Response.json(books);
}
