"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./SimpleSlider.module.css";
export default function SimpleSlider() {
  // Danh sách đường dẫn ảnh (Thay bằng ảnh thực tế trong thư mục public của bạn)
  const images = [
    "/hoa cam tu cau.jpg",
    "/hoa cam tu cau.jpg",
    "/hoa cam tu cau.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Chuyển đến ảnh tiếp theo (Hết ảnh sẽ quay lại ảnh đầu)
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Quay lại ảnh trước (Hết ảnh sẽ nhảy về ảnh cuối)
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className={styles.slider}>
      {/* Khung chứa ảnh */}
      <div className={styles.imageContainer}>
        <Image
          src={images[currentIndex]}
          alt={`Slider image ${currentIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          priority
          className={styles.image}
        />
      </div>

      {/* Nút bấm chuyển ảnh */}
      <button onClick={prevSlide} className={`${styles.btn} ${styles.prev}`}>
        ❮
      </button>
      <button onClick={nextSlide} className={`${styles.btn} ${styles.next}`}>
        ❯
      </button>

      {/* Các chấm tròn nhỏ hiển thị vị trí hiện tại (Dots indicator) */}
      <div className={styles.dots}>
        {images.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}