import { useBooks } from '../../context/Books'; 

const Get = () => {
  const { books } = useBooks(); 
  return (
    <div>
      <h2>Book Library</h2>
      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id || book._id} style={{ margin: '10px 0' }}>
              <strong>{book.title}</strong> by {book.author}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Get;
