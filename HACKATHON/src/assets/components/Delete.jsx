import { useBooks } from '../../context/Books'; 

const Delete = () => {
  const { books, deleteBook } = useBooks();
  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteBook(id);
    }
  };

  return (
    <div>
      <h2>Remove Book</h2>
      <p>Click on any book to delete it</p>
      <ul>
        {books.map((book) => {
          const bookId = book.id || book._id;
          return (
            <li 
              key={bookId} 
              onClick={() => handleDelete(bookId, book.title)}
              style={{ cursor: 'pointer', color: 'red', margin: '10px 0', textDecoration: 'none' }}
            >
              {book.title} (by {book.author})
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Delete;
