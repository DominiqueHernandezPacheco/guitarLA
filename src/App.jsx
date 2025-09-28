import Header from "./Components/Headers";
import Guitar from "./Components/Guitar";
import { db } from "./data/db";
import "./App.css";
import { useState, useEffect } from "react"; 

function App() {
  const [data] = useState(db);

  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart');
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  };
  const [cart, setCart] = useState(initialCart);

   useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // eliminar producto
  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }

  // aumentar cantidad
  function increaseQuantity(id) {
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
  }

  // vaciar carrito
  function clearCart() {
    setCart([]);
  }

  //funcion disminuir producto
function decreaseQuantity(id) {
    const updatedCart = cart.map( item => {
        if(item.id === id && item.quantity > 1) {
            return {
                ...item,
                quantity: item.quantity - 1
            }
        }
        return item
    }).filter( item => item.id !== id || item.quantity > 0) // Si la cantidad llega a 0, lo elimina

    // Una forma más directa de remover si la cantidad es 1
    const itemInCart = cart.find(item => item.id === id);
    if (itemInCart.quantity === 1) {
        setCart(cart.filter(item => item.id !== id));
    } else {
        const newCart = cart.map(item => {
            if (item.id === id) {
                return {...item, quantity: item.quantity - 1}
            }
            return item;
        });
        setCart(newCart);
    }
}

  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        clearCart={clearCart}
        decreaseQuantity={decreaseQuantity}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map(guitar => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              cart={cart}
              setCart={setCart} // 👈 aquí puedes manejar "agregar al carrito"
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
