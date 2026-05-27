"use client";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Flower Shop</div>

      <nav className={styles.nav}>
       
        <a href="/chitietsanpham">Sản phẩm</a>
        <a href="#">Liên hệ</a>
      </nav>

      <div className={styles.actions}>
        <button className={styles.login}>Đăng nhập</button>
        <button className={styles.cart}>🛒</button>
      </div>
    </header>
  );
}