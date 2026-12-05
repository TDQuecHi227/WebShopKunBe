import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../CartContext'
import styles from './Header.module.css'

export default function Header() {
  const { totalCount } = useCart()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          Take Ownership
        </Link>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>
            Shop
          </NavLink>
          <NavLink to="/admin/products" className={({ isActive }) => isActive ? styles.active : ''}>
            Admin
          </NavLink>
        </nav>
        <Link to="/cart" className={styles.cartLink}>
          <span className={styles.cartIcon}>🛒</span>
          {totalCount > 0 && (
            <span className={styles.cartBadge}>{totalCount}</span>
          )}
        </Link>
      </div>
    </header>
  )
}
