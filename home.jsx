import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { MakeProduct } from "./react.jsx";

function Contact() {
  return (
    <div className="contact">
      <p>ליצירת קשר</p>
      <input type="text" placeholder="שם מלא" />
      <input type="text" placeholder="פלאפון" />
      <button id="send">שלח</button>
    </div>
  );
}

function Home() {
  return (
    <div className="home-container">
      <h1>ברוכים הבאים לחנות המוצרים שלנו!</h1>
      <p>כאן תמצאו את המוצרים הטובים ביותר במחירי מבצע.</p>
      <MakeProduct/>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">דף הבית</Link>
        <Link to="/products">מוצרים</Link>
        <Link to="/contact">אודות</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<MakeProduct />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}