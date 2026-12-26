import './App.css'
import { useState, useEffect  } from "react";
import { FaBookOpen } from "react-icons/fa";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";

type Book = {
  id: number;
  title: string;
  author: string;
  price: string;
  image: string;
};

function App() {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [fileKey, setFileKey] = useState(0);




 const [books, setBooks] = useState<Book[]>(() => {
  const savedBooks = localStorage.getItem("books");

  if (savedBooks) {
    return JSON.parse(savedBooks);
  }

  return [
    {
      id: 1,
      title: "Book 1",
      author: "Ahmad",
      price: "765",
      image: img1,

    },
     {
      id: 2,
      title: "Book 2",
      author: "Salem",
      price: "75",
      image:
        img2,
    },
  ];
});

  useEffect(() => {
      localStorage.setItem("books", JSON.stringify(books));
      }, [books]);
  const clearForm = () => {
    setTitle("");
    setAuthor("");
    setPrice("");
    setImage("");
    setEditId(null);
    setFileKey((prev) => prev + 1);
  };

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result as string);
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !price.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId !== null) {
      setBooks((prev) =>
        prev.map((book) =>
          book.id === editId
            ? {
                ...book,
                title,
                author,
                price,
                image: image || book.image,
              }
            : book
        )
      );
    } else {
      const newBook: Book = {
        id: Date.now(),
        title,
        author,
        price,
        image:
          image ,      };

      setBooks((prev) => [...prev, newBook]);
    }

    clearForm();
  };

  const handleEdit = (book: Book) => {
    setTitle(book.title);
    setAuthor(book.author);
    setPrice(book.price);
    setImage("");
    setEditId(book.id);
    setFileKey((prev) => prev + 1);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));

    if (editId === id) {
      clearForm();
    }
  };

  return (
    <div className="min-h-screen bg-white px-5 pt-[23px] pb-10">

      <h1 className="mb-[24px] flex items-center justify-center gap-3 text-center text-[36px] font-semibold leading-tight text-[#212529]">
        <span>📚</span>
        Book Store CRUD
      </h1>

      <main className="mx-auto w-full max-w-[1470px]">

        <div className="mb-[9px] flex justify-end">
          <button
            type="button"
            onClick={clearForm}
            className="rounded-md bg-[#212529] px-[12px] py-[8px] text-sm text-white transition hover:bg-black"
          >
            Clear All
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="
            mb-[27px]
            grid grid-cols-1 gap-[9px]
            rounded-lg border border-[#dee2e6]
            bg-white p-[18px]
            shadow-[0_8px_18px_rgba(0,0,0,0.13)]
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr]
          "
        >
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-[43px] min-w-0 rounded-lg border border-[#dee2e6] px-[13px] text-[17px] text-[#495057] outline-none placeholder:text-[#6c757d] focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="h-[43px] min-w-0 rounded-lg border border-[#dee2e6] px-[13px] text-[17px] text-[#495057] outline-none placeholder:text-[#6c757d] focus:border-blue-500"
          />

          <input
            type="number"
            min="0"
            step="any"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="h-[43px] min-w-0 rounded-lg border border-[#dee2e6] px-[13px] text-[17px] text-[#495057] outline-none placeholder:text-[#6c757d] focus:border-blue-500"
          />

          <input
            key={fileKey}
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="
              h-[43px] min-w-0 w-full
              overflow-hidden rounded-lg
              border border-[#dee2e6]
              text-[16px] text-[#495057]
              file:mr-[10px] file:h-full
              file:border-0 file:border-r
              file:border-[#dee2e6]
              file:bg-[#f8f9fa]
              file:px-[13px] file:text-[16px]
              file:text-[#495057]
            "
          />

          <button
            type="submit"
            className="h-[43px] min-w-0 rounded-lg bg-[#0d6efd] px-5 text-[17px] text-white transition hover:bg-[#0b5ed7]"
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </form>

        <div className="grid grid-cols-1 justify-start gap-[28px] sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,347px)]">

          {books.map((book) => (
            <div
              key={book.id}
              className="
                w-full max-w-[347px]
                overflow-hidden rounded-lg
                border border-[#dee2e6]
                bg-white
                shadow-[0_8px_18px_rgba(0,0,0,0.13)]
              "
            >
             {book.image ? (
  <img
    src={book.image}
    alt={book.title}
    className="h-[228px] w-full object-cover"
  />
) : (
  <div className="flex h-[228px] w-full items-center justify-center bg-gray-100">
    <FaBookOpen className="text-6xl text-gray-400" />
  </div>
)}

              <div className="p-[18px]">

                <h2 className="mb-[7px] text-[22px] font-semibold leading-tight text-[#212529]">
                  {book.title}
                </h2>

                <p className="mb-[7px] text-[18px] text-[#495057]">
                  Author: {book.author}
                </p>

                <p className="mb-[18px] text-[18px] text-[#198754]">
                  ${book.price}
                </p>

                <div className="flex items-center justify-between">

                  <button
                    type="button"
                    onClick={() => handleEdit(book)}
                    className="rounded-md bg-[#ffc107] px-[11px] py-[7px] text-[16px] text-[#212529] transition hover:bg-[#ffca2c]"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(book.id)}
                    className="rounded-md bg-[#dc3545] px-[11px] py-[7px] text-[16px] text-white transition hover:bg-[#bb2d3b]"
                  >
                    Delete
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>

        {books.length === 0 && (
          <p className="mt-10 text-center text-gray-500">
            No books available.
          </p>
        )}

      </main>
    </div>
  );
}

export default App;
