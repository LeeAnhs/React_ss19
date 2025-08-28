import React, { useMemo } from 'react';

const cartItems = [
  { id: 1, name: 'Sản phẩm A', price: 100000, quantity: 2 },
  { id: 2, name: 'Sản phẩm B', price: 200000, quantity: 1 },
];

function ShoppingCart() {
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} giá: {item.price} số lượng: {item.quantity}
          </li>
        ))}
      </ul>
      <h3>{total}VNĐ</h3>
    </div>
  );
}

export default ShoppingCart;