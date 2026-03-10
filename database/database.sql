CREATE DATABASE smart_lost_found;
USE smart_lost_found;

-- =========================
-- 1. ROLES
-- =========================
CREATE TABLE roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL
);

INSERT INTO roles (role_name) VALUES
('Admin'),
('User'),
('Staff');


-- =========================
-- 2. USERS
-- =========================
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    role_id INT,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    profile_image VARCHAR(255) NULL,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

INSERT INTO users (role_id, full_name, email, phone, password) VALUES
(1,'System Admin','admin@lostfound.com','0610000000','admin123'),
(2,'Ahmed Ali','ahmed@email.com','0611111111','user123'),
(3,'Staff Member','staff@email.com','0612222222','staff123');


-- =========================
-- 3. CATEGORIES
-- =========================
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100)
);

INSERT INTO categories (category_name) VALUES
('Electronics'),
('Documents'),
('Bags'),
('Jewelry'),
('Phones'),
('Keys'),
('Clothes'),
('Other');


-- =========================
-- 4. LOCATIONS
-- =========================
CREATE TABLE locations (
    location_id INT AUTO_INCREMENT PRIMARY KEY,
    location_name VARCHAR(150),
    description TEXT
);

INSERT INTO locations (location_name, description) VALUES
('Airport','Airport terminal area'),
('School','School campus'),
('Bus Station','Public bus station'),
('Shopping Mall','Mall or market'),
('Hospital','Hospital area');


-- =========================
-- 5. ITEMS
-- =========================
CREATE TABLE items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    item_name VARCHAR(150),
    description TEXT,
    item_status ENUM('lost','found'),
    date_reported DATE,
    location_id INT,
    reported_by INT,
    status ENUM('pending','matched','claimed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (category_id) REFERENCES categories(category_id),
    FOREIGN KEY (location_id) REFERENCES locations(location_id),
    FOREIGN KEY (reported_by) REFERENCES users(user_id)
);


-- =========================
-- 6. ITEM IMAGES
-- =========================
CREATE TABLE item_images (
    image_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    image_path VARCHAR(255),
    FOREIGN KEY (item_id) REFERENCES items(item_id)
);


-- =========================
-- 7. REPORTS
-- =========================
CREATE TABLE reports (
    report_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    report_type ENUM('lost','found'),
    report_date DATE,
    reported_by INT,
    description TEXT,

    FOREIGN KEY (item_id) REFERENCES items(item_id),
    FOREIGN KEY (reported_by) REFERENCES users(user_id)
);


-- =========================
-- 8. CLAIMS
-- =========================
CREATE TABLE claims (
    claim_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    user_id INT,
    claim_description TEXT,
    claim_status ENUM('pending','approved','rejected') DEFAULT 'pending',
    claim_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (item_id) REFERENCES items(item_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);


-- =========================
-- 9. MATCHES
-- =========================
CREATE TABLE matches (
    match_id INT AUTO_INCREMENT PRIMARY KEY,
    lost_item_id INT,
    found_item_id INT,
    match_status ENUM('pending','confirmed','rejected') DEFAULT 'pending',
    matched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =========================
-- 10. MESSAGES
-- =========================
CREATE TABLE messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT,
    receiver_id INT,
    message TEXT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (sender_id) REFERENCES users(user_id),
    FOREIGN KEY (receiver_id) REFERENCES users(user_id)
);


-- =========================
-- 11. NOTIFICATIONS
-- =========================
CREATE TABLE notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(user_id)
);


-- =========================
-- 12. ACTIVITY LOGS
-- =========================
CREATE TABLE activity_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =========================
-- 13. VERIFICATIONS
-- =========================
CREATE TABLE verifications (
    verification_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    verified_by INT,
    verification_status ENUM('pending','verified','rejected'),
    verification_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (item_id) REFERENCES items(item_id),
    FOREIGN KEY (verified_by) REFERENCES users(user_id)
);
