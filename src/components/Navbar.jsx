import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">דף הבית</Link>
      <Link to="/products">מוצרים</Link>
      <Link to="/contact">אודות</Link>
    </nav>
  );
}


export default Navbar;

