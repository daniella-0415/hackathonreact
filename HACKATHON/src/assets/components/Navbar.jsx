import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    display: 'flex',
    gap: '15px',
    padding: '10px',
    background: '#1a0e0e',
    marginBottom: '20px'
  };

  return (
    <nav style={navStyle}>
      <Link to="/">View Books (Get)</Link>
      <Link to="/create">Add Book (Create)</Link>
      <Link to="/update">Edit Book (Update)</Link>
      <Link to="/delete">Remove Book (Delete)</Link>
    </nav>
  );
};

export default Navbar;
