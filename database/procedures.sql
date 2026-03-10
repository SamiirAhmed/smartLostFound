DELIMITER //

-- =============================
-- ADD ROLE
-- =============================
CREATE PROCEDURE add_role(
IN p_role_name VARCHAR(50)
)
BEGIN
INSERT INTO roles(role_name)
VALUES(p_role_name);
END //

-- =============================
-- ADD USER
-- =============================
CREATE PROCEDURE add_user(
IN p_role INT,
IN p_name VARCHAR(100),
IN p_email VARCHAR(100),
IN p_phone VARCHAR(20),
IN p_password VARCHAR(255)
)
BEGIN
INSERT INTO users(role_id,full_name,email,phone,password)
VALUES(p_role,p_name,p_email,p_phone,p_password);
END //

-- =============================
-- ADD CATEGORY
-- =============================
CREATE PROCEDURE add_category(
IN p_category VARCHAR(100)
)
BEGIN
INSERT INTO categories(category_name)
VALUES(p_category);
END //

-- =============================
-- ADD LOCATION
-- =============================
CREATE PROCEDURE add_location(
IN p_location VARCHAR(150),
IN p_description TEXT
)
BEGIN
INSERT INTO locations(location_name,description)
VALUES(p_location,p_description);
END //

-- =============================
-- ADD ITEM
-- =============================
CREATE PROCEDURE add_item(
IN p_category INT,
IN p_name VARCHAR(150),
IN p_description TEXT,
IN p_status VARCHAR(10),
IN p_location INT,
IN p_user INT
)
BEGIN
INSERT INTO items(category_id,item_name,description,item_status,date_reported,location_id,reported_by)
VALUES(p_category,p_name,p_description,p_status,CURDATE(),p_location,p_user);
END //

-- =============================
-- ADD ITEM IMAGE
-- =============================
CREATE PROCEDURE add_item_image(
IN p_item INT,
IN p_image VARCHAR(255)
)
BEGIN
INSERT INTO item_images(item_id,image_path)
VALUES(p_item,p_image);
END //

-- =============================
-- CREATE REPORT
-- =============================
CREATE PROCEDURE add_report(
IN p_item INT,
IN p_type VARCHAR(10),
IN p_user INT,
IN p_description TEXT
)
BEGIN
INSERT INTO reports(item_id,report_type,report_date,reported_by,description)
VALUES(p_item,p_type,CURDATE(),p_user,p_description);
END //

-- =============================
-- CLAIM ITEM
-- =============================
CREATE PROCEDURE add_claim(
IN p_item INT,
IN p_user INT,
IN p_description TEXT
)
BEGIN
INSERT INTO claims(item_id,user_id,claim_description)
VALUES(p_item,p_user,p_description);
END //

-- =============================
-- MATCH ITEMS
-- =============================
CREATE PROCEDURE add_match(
IN p_lost INT,
IN p_found INT
)
BEGIN
INSERT INTO matches(lost_item_id,found_item_id)
VALUES(p_lost,p_found);
END //

-- =============================
-- SEND MESSAGE
-- =============================
CREATE PROCEDURE send_message(
IN p_sender INT,
IN p_receiver INT,
IN p_message TEXT
)
BEGIN
INSERT INTO messages(sender_id,receiver_id,message)
VALUES(p_sender,p_receiver,p_message);
END //

-- =============================
-- ADD NOTIFICATION
-- =============================
CREATE PROCEDURE add_notification(
IN p_user INT,
IN p_message TEXT
)
BEGIN
INSERT INTO notifications(user_id,message)
VALUES(p_user,p_message);
END //

-- =============================
-- ADD ACTIVITY LOG
-- =============================
CREATE PROCEDURE add_activity(
IN p_user INT,
IN p_action VARCHAR(255)
)
BEGIN
INSERT INTO activity_logs(user_id,action)
VALUES(p_user,p_action);
END //

-- =============================
-- VERIFY ITEM
-- =============================
CREATE PROCEDURE verify_item(
IN p_item INT,
IN p_staff INT,
IN p_status VARCHAR(20)
)
BEGIN
INSERT INTO verifications(item_id,verified_by,verification_status)
VALUES(p_item,p_staff,p_status);
END //

DELIMITER ;