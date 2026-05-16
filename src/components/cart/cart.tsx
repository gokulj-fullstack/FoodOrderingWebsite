import React, { useEffect, useState, useCallback } from "react";
import "./cart.css";
import { Button, Card } from "react-bootstrap";
import CardImage from "../../assets/images/food.jpg";
import { getUserRole } from "../../utils/userdata";

interface CartItem {
  id: number;
  userId: number;
  item: string;
  des: string;
}

const Cart: React.FC = () => {
  const userInfo = getUserRole();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const getCartItems = useCallback(() => {
    const cartItem = localStorage.getItem("cartItem");
    if (!cartItem) return;

    const parsed: CartItem[] = JSON.parse(cartItem);
    const filtered = parsed.filter(
      (item: CartItem) => item.userId === userInfo.id
    );

    setCartItems(filtered);
  }, [userInfo.id]);

  useEffect(() => {
    getCartItems();
  }, [getCartItems]);

  const removeCartItems = (data: CartItem) => {
    const updatedCart = cartItems.filter(
      (item: CartItem) => item.id !== data.id
    );

    setCartItems(updatedCart);
    localStorage.setItem("cartItem", JSON.stringify(updatedCart));
  };

  return (
    <div className="cart-container">
      {cartItems.length > 0 ? (
        cartItems.map((item: CartItem) => (
          <Card className="cart-card" key={item.id}>
            <Card.Img variant="top" src={CardImage} />
            <Card.Body>
              <Card.Title>{item.item}</Card.Title>
              <Card.Text>{item.des}</Card.Text>
              <Button onClick={() => removeCartItems(item)}>Remove</Button>
            </Card.Body>
          </Card>
        ))
      ) : (
        <div className="no-cart">No Cart Item</div>
      )}
    </div>
  );
};

export default Cart;
