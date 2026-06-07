import React from "react";
import styles from "./Header.module.css";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import { FaClipboardUser } from "react-icons/fa6";
import { Link } from "react-router-dom";




const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        
        {/* Logo */}
        <div className={styles.logo}>
          Shop<span>Ease</span>
        </div>

        {/* Search Bar */}
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search for products..."
            className={styles.searchInput}
          />
          <button className={styles.searchBtn}>
            <FaSearch />
          </button>
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/deals">Deals</Link>
        </nav>

        {/* Actions */}
        <div className={styles.actions && styles.nav}>
          <Link to="/signup">
            {/* <button className={styles.iconBtn} title="Registration">
              <FaClipboardUser />
            </button> */}
            Sign Up
          </Link>
          <Link to="/login">
            {/* <button className={styles.iconBtn} title="Login">
              <FaUser />
            </button> */}
            Login
          </Link>
          <button className={styles.iconBtn} title="Cart">
            <FaShoppingCart />
            <span className={styles.cartBadge}>2</span>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;