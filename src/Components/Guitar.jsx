export default function Guitar({ guitar, cart, setCart }) {
  const { id, name, image, description, price } = guitar;

  const handleClick = () => {
    // Ver si ya existe en el carrito
    const itemExists = cart.find(item => item.id === id);

    if (itemExists) {
      // Si existe, aumentamos la cantidad
      const updatedCart = cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
    } else {
      // Si no existe, lo agregamos con cantidad = 1
      setCart([...cart, { ...guitar, quantity: 1 }]);
    }
  };

  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img className="img-fluid" src={`/img/${image}.jpg`} alt={`imagen ${name}`} />
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
        <p>{description}</p>
        <p className="fw-black text-primary fs-3">${price}</p>
        <button 
          type="button" 
          className="btn btn-dark w-100"
          onClick={handleClick}
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}