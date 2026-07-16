import { useBooks } from '../../context/Books'; 

const Update = () => {
  const { books, updateBook } = useBooks(); 

  const handleUpdateClick = (book) => {
    const bookId = book.id || book._id;
    const newTitle = prompt('Enter new book title:', book.title);
    const newAuthor = prompt('Enter new author name:', book.author);

    if (newTitle !== null && newAuthor !== null) {
      updateBook(bookId, { title: newTitle, author: newAuthor });
      alert('Book updated successfully!');
    }
  };

  return (
    <div>
      <h2>Update Book</h2>
      <p>Click on any bookto update its title or author name</p>
      <ul>
        {books.map((book) => (
          <li 
            key={book.id || book._id} 
            onClick={() => handleUpdateClick(book)}
            style={{ cursor: 'pointer', padding: '5px', borderBottom: '1px solid #ccc', margin: '5px 0' }}
          >
            <strong>{book.title}</strong> by {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Update;
