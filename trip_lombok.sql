-- ============================================
-- DATABASE: TRIP LOMBOK
-- Import ke phpMyAdmin atau jalankan via MySQL
-- ============================================

CREATE DATABASE IF NOT EXISTS trip_lombok
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE trip_lombok;

-- ============================================
-- TABEL: users
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)  NOT NULL,
    email       VARCHAR(150)  NOT NULL UNIQUE,
    password    VARCHAR(255)  NOT NULL,   -- bcrypt hash
    role        ENUM('user','admin') DEFAULT 'user',
    is_active   TINYINT(1)   DEFAULT 1,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- DATA AWAL (seed) — password: 123456
-- Hash bcrypt dari "123456"
-- ============================================
INSERT INTO users (name, email, password, role) VALUES
('Hisalim UX',  'hisalim.ux@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Guest Demo',  'guest@triplotombok.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- ============================================
-- TABEL: mobil
-- ============================================
CREATE TABLE IF NOT EXISTS mobil (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    nama            VARCHAR(100) NOT NULL,
    kapasitas       VARCHAR(50),
    harga_self      INT          NOT NULL COMMENT 'Rupiah / 24 Jam',
    harga_driver    INT          NOT NULL COMMENT 'Rupiah / 12 Jam',
    harga_driver_bbm INT         NOT NULL COMMENT 'Rupiah / 12 Jam',
    gambar          VARCHAR(255),
    tersedia        TINYINT(1)   DEFAULT 1,
    created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO mobil (nama, kapasitas, harga_self, harga_driver, harga_driver_bbm, gambar) VALUES
('Jeep Sport 4X4',          '3-4 penumpang',   325000, 550000, 700000, 'image/Jeep PNG.avif'),
('Toyota Alphard',          '3-4 penumpang',   350000, 550000, 700000, 'image/TOYOTA ALPHARD.jpg'),
('Toyota HiAce Car Minivan','11-16 penumpang',  800000, 900000, 950000, 'image/Toyota HiAce Car Minivan PNG.jpg'),
('Toyota Fortuner',         '4-5 penumpang',   500000, 600000, 750000, 'image/Toyota Fortuner Sport.jpg');

-- ============================================
-- TABEL: pemesanan
-- ============================================
CREATE TABLE IF NOT EXISTS pemesanan (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    mobil_id    INT          NOT NULL,
    tipe_sewa   ENUM('self_drive','dengan_driver','driver_bbm') NOT NULL,
    tanggal_mulai DATE       NOT NULL,
    tanggal_selesai DATE     NOT NULL,
    total_harga INT          NOT NULL,
    status      ENUM('pending','confirmed','cancelled','selesai') DEFAULT 'pending',
    catatan     TEXT,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)  REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mobil_id) REFERENCES mobil(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABEL: sessions (opsional, untuk server-side session)
-- ============================================
CREATE TABLE IF NOT EXISTS sessions (
    session_id  VARCHAR(128) PRIMARY KEY,
    user_id     INT          NOT NULL,
    ip_address  VARCHAR(45),
    user_agent  TEXT,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    expires_at  DATETIME     NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;
