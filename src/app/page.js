import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
// Lưu ý: Hãy đảm bảo thư mục ngoài đời thực viết đúng chữ thường/hoa như dòng dưới
import Header from "./components/header/header";

export default function Home() {
  // 1. Khai báo danh sách 12 sản phẩm
  const products = [
    { id: 1, name: "Hoa Peony", img: "/hoa1.png" },
    { id: 2, name: "Hoa Cẩm Tú Cầu", img: "/hoa2.png" },
    { id: 3, name: "Hoa Sophia", img: "/hoa3.png" },
    { id: 4, name: "Hoa Tulip", img: "/hoa4.png" },
    { id: 5, name: "Hoa Cẩm Chướng", img: "/hoa5.png" },
    { id: 6, name: "Hoa Hồng", img: "/hoa6.png" },
    { id: 7, name: "Hoa Hướng Dương", img: "/hoa7.png" },
    { id: 8, name: "Hoa Baby", img: "/hoa8.png" }
  ];

  return (
    <div className={styles.container}>
      <Header />

      {/* --- PHẦN 2: LAYOUT SẢN PHẨM (Nội dung chính) --- */}
      <main className={styles.productGrid}>
        {products.map((item) => (
          <div key={item.id} className={styles.product}>
            <div className={styles.mainProduct}>
              
              {/* Bọc toàn bộ hình ảnh và link dẫn sang trang chi tiết đúng cách */}
              <Link href="/chitietsanpham" className={styles.productLink}>
                <div className={styles.imageBox}>
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={180}
                    height={200}
                    style={{ width: '100%', height: 'auto' }} // Thay thế cho thuộc tính layout="responsive" cũ
                  />
                </div>
              </Link>

              {/* Tên sản phẩm */}
              <div className={styles.productName}>
                <h5>{item.name}</h5>
              </div>

              {/* Giá tiền */}
              <div className={styles.productPrice}>
                <strong className={styles.price}>300.000₫</strong>
                <span className={styles.oldPrice}>550.000₫</span>
              </div>

              {/* Trạng thái kho hàng */}
              <div className={styles.productRemain}>
                <span>🔥 Còn 10 suất</span>
              </div>
            </div>

            {/* Nút hành động */}
            <div className={styles.buyButton}>
              <Link href="#">MUA NGAY</Link>
            </div>
          </div>
        ))}
      </main>

      {/* --- PHẦN 3: LAYOUT FOOTER (Chân trang) --- */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p><strong>© 2026 BOMBER SHOP - NGOC</strong></p>
          <p>Mã số sinh viên: 2024123456 | Lớp: Công nghệ thông tin</p>
          <p>Địa chỉ: Quận 12, TP. Hồ Chí Minh | Hotline: 0123.456.789</p>
          <p>Dự án thực hành lập trình Web với Next.js</p>
        </div>
      </footer>
    </div>
  );
}