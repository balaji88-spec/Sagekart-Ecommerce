import { useState } from 'react'
import { Link } from 'react-router-dom'
import { rupee, FREE_DELIVERY } from '../shop'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, changeQty, removeItem, clearCart, total } = useCart()
  const [order, setOrder] = useState('')

  const placeOrder = () => {
    setOrder(`SK${Date.now().toString().slice(-8)}`)
    clearCart()
  }

  if (order) {
    return (
      <div className="empty" role="status">
        <h1>Order confirmed</h1>
        <p>Order number {order}. This is a demo, so nothing was charged or shipped.</p>
        <Link to="/">Continue shopping</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return <div className="empty"><h1>Your cart is empty</h1><Link to="/">Continue shopping</Link></div>
  }

  return (
    <>
      <h1>Your cart</h1>
      <p>{total >= FREE_DELIVERY ? 'You get free delivery.' : `Add ${rupee(FREE_DELIVERY - total)} more for free delivery.`}</p>
      <progress aria-label="Progress to free delivery" max={FREE_DELIVERY} value={Math.min(total, FREE_DELIVERY)} />
      {items.map((item) => (
        <div key={item.id} className="row">
          <img src={item.image} alt="" />
          <div>
            <h2>{item.title}</h2>
            <p>{rupee(item.price)} each</p>
            <button aria-label="Decrease quantity" onClick={() => changeQty(item.id, -1)}>−</button>
            <span className="qty">{item.qty}</span>
            <button aria-label="Increase quantity" onClick={() => changeQty(item.id, 1)}>+</button>
            <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
          <p className="price">{rupee(item.price * item.qty)}</p>
        </div>
      ))}
      <p className="total">Grand total: {rupee(total)}</p>
      <div className="actions">
        <button className="plain" onClick={() => window.confirm('Remove all items from your cart?') && clearCart()}>Clear cart</button>
        <button onClick={placeOrder}>Place demo order</button>
      </div>
    </>
  )
}
