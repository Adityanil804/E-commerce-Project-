import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Orders = () => {
  const { orders } = useSelector((state) => state.orders);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-xl font-semibold mb-4">No orders yet</h2>
        <Link
          to="/products"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>

        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow p-6 mb-6"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="font-semibold">Order ID: #{order.id}</p>
                <p className="text-sm text-gray-500">
                  Placed on {order.createdAt}
                </p>
              </div>
              <span className="text-sm font-semibold text-purple-600">
                {order.status}
              </span>
            </div>

        
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 w-16 object-contain"
                  />
                  <div className="flex-1">
                    <p className="font-medium line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    Rs.{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

       
            <div className="text-right mt-4 font-bold text-lg">
              Total: Rs.{order.total}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
