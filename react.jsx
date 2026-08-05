import React, { useState, useEffect } from "react";

function ProductCard({ title, price, discount = 0, isOnSale }) {
  const [quantity, setQuantity] = useState(0);

  const finalPrice = price * (1 - discount / 100);
  const totalPrice = finalPrice * quantity;

  function handlePlus() {
    setQuantity(quantity + 1);
  }

  function handleMinus() {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <article className="product-card">
      <h2>
        {title} {isOnSale && <span className="sale-badge">(במבצע!)</span>}
      </h2>
    
      {/* עיצוב מותנה: אם המוצר במבצע, המחיר יהיה אדום */}
      <p className={isOnSale ? "sale-badge" : ""}>
             מחיר: {price} ₪
        </p>

      {discount > 0 && <p>מחיר לאחר הנחה: {finalPrice} ₪</p>}

      <div className="counter-box">
        <button onClick={handleMinus}>-</button>
        <span> כמות: {quantity} </span>
        <button onClick={handlePlus}>+</button>
      </div>

      <h4>סה"כ לתשלום עבור מוצר זה: {totalPrice} ₪</h4>
    </article>
  );
}



export function MakeProduct() {
   const [prudoct , setprudouct ]=useState([]);
   const [loading , isloding ]=useState(true);
   
    useEffect(()=>{
        setTimeout(() => {
            const productdata=[
            { id: 101, title: "אוזניות אלחוטיות", price: 200, discount: 20, isOnSale: true },
            { id: 102, title: "מקלדת מכנית", price: 450, discount: 0, isOnSale: false },
            { id: 103, title: "עכבר גיימינג", price: 150, discount: 10, isOnSale: true }
            ];
            setprudouct(productdata)
            isloding(false)

        }, 2000);

    },[])
    
    if (loading){ 
    return (
        <div><h1>the item is loading</h1> </div>
        
    )}
    return (
    <section className="store-container">
      {prudoct.map((item) => (
        <ProductCard
          key={item.id}
          title={item.title}
          price={item.price}
          discount={item.discount}
          isOnSale={item.isOnSale}
        />
      ))}
    </section>
  );
}


export default MakeProduct;