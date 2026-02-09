import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, increaseQty, decreaseQty, clearCart } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart)

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (items.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Cart is empty!</h3>
        <Link to="/products" className="btn btn-primary mt-3"> Continue Shopping</Link>

      </div>
    )
  }
  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      <div className="max-w-4x1 mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-2x1 font-bold mb-6">
          Your Cart
        </h1>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b py-4"
          >


            <img
              src={item.image}
              alt={item.title}
              className="h-20 object-contain"
            />
            <div className="flex-1 ml-4">
              <h2 className="font-semibold text-dark">
                {item.title}
              </h2>
              {/* <p className="font-semibold text-black">{item.title}</p> */}
              <p className="text-purple-600 font-bold">
                Rs.{item.price}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                className="px-2 bg-gray-200 rounded"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => dispatch(increaseQty(item.id))}
                className="px-2 bg-gray-200 rounded"
              >
                +
              </button>
            </div>
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-red-500 font-semibold"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="text-right mt-6">
          <p className="text-xl font-bold">
            Total: Rs.{totalPrice}
          </p>
          <button
            onClick={() => dispatch(clearCart())}
            className="text-red-500 font-semibold"
          >
            clear Cart
          </button>
          <div className="mt-3">
            <Link to="/checkout" className='"btn btn-success'>
              proceed to Checkout
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
