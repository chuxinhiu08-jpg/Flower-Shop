"use client";
import React, { useState } from 'react';
import Header from '../components/header/header';

import SimpleSlider from "../components/slider/slider"; // Lưu ý dấu ./ chứ không phải ../
import styles from "./chitietsanpham.module.css";


export default function ChiTietSanPham() {
  // Quản lý trạng thái Size được chọn (Mặc định là M)
  const [selectedSize, setSelectedSize] = useState('M');

  // Hàm xử lý khi người dùng nhấn "THÊM VÀO GIỎ HÀNG"
  const handleAddToCart = () => {
    alert(`Đã thêm "Áo Khoác Bomber Classic" - Size ${selectedSize} vào giỏ hàng thành công!`);
  };

  return (
    <>
      <Header /> 
      
      <main className={styles.mainContainer}>
        <div className={styles.contentWrapper}>
          
          {/* Bên trái: Slider hình ảnh */}
          <div className={styles.leftColumn}>
            <SimpleSlider />
          </div>

          {/* Bên phải: Thông tin chi tiết */}
          <div className={styles.rightColumn}>
            <h1 className={styles.productTitle}>
             Hoa Cẩm Tú Cầu
            </h1>
            
            {/* Phần hiển thị giá tiền */}
            <div className={styles.giaban}>
              <p className={styles.currentPrice}>
                300.000 ₫
                <span className={styles.giacu}> 550.000 ₫</span>
              </p>
            </div>

            {/* Mô tả sản phẩm */}
            <div className={styles.descriptionSection}>
              <h3 className={styles.sectionTitle}>Mô tả sản phẩm:</h3>
              <p className={styles.descriptionText}>
              Sự tròn đầy, viên mãn: Cấu trúc hình cầu của bó hoa đại diện cho sự gắn kết, lòng biết ơn và những cảm xúc chân thành nhất từ trái tim. <br/>
              Vibe nhẹ nhàng nhưng cuốn hút: Bó hoa này vừa có nét mộc mạc, tự nhiên của hoa cỏ Đà Lạt, vừa mang nét sang trọng, tinh tế của châu Âu. Ôm bó này trên tay chụp ảnh "sống ảo" là bảo đảm chuẩn không cần chỉnh. <br/>
              Trắng / Xanh lá nhẹ: Tinh khôi, hiện đại và rất dễ phối với các loại hoa lá phụ khác để tạo điểm nhấn.
              </p>
            </div>

            {/* Bộ chọn Size */}
            <div className={styles.sizeSection}>
              <label className={styles.sizeLabel}>
                Chọn Size:
              </label>
              <select 
                value={selectedSize} 
                onChange={(e) => setSelectedSize(e.target.value)}
                className={styles.sizeSelect}
              >
                <option value="M">M</option>
                <option value="L">L</option>
              </select>
            </div>

            {/* Nút thêm vào giỏ hàng */}
            <button 
              onClick={handleAddToCart}
              className={styles.btnAddToCart}
            >
              THÊM VÀO GIỎ HÀNG
            </button>
          </div>

        </div>
      </main>
    </>
  );
}