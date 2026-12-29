import { rupee } from '../shop'

export default function Price({ product }) {
  return (
    <p className="price">
      {rupee(product.price)}
      {product.off > 0 && <small> <s className="muted">{rupee(product.mrp)}</s> <span className="off">{product.off}% off</span></small>}
    </p>
  )
}
