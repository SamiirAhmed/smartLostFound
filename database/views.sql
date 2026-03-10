-- =============================
-- VIEW USERS WITH ROLES
-- =============================
CREATE VIEW view_users AS
SELECT 
users.user_id,
users.full_name,
users.email,
roles.role_name
FROM users
JOIN roles ON users.role_id = roles.role_id;

-- =============================
-- VIEW ITEMS FULL DETAILS
-- =============================
CREATE VIEW view_items AS
SELECT
items.item_id,
items.item_name,
items.item_status,
categories.category_name,
locations.location_name,
users.full_name,
items.date_reported
FROM items
JOIN categories ON items.category_id = categories.category_id
JOIN locations ON items.location_id = locations.location_id
JOIN users ON items.reported_by = users.user_id;

-- =============================
-- VIEW LOST ITEMS
-- =============================
CREATE VIEW view_lost_items AS
SELECT *
FROM items
WHERE item_status='lost';

-- =============================
-- VIEW FOUND ITEMS
-- =============================
CREATE VIEW view_found_items AS
SELECT *
FROM items
WHERE item_status='found';

-- =============================
-- VIEW CLAIMS REPORT
-- =============================
CREATE VIEW view_claims AS
SELECT
claims.claim_id,
users.full_name,
items.item_name,
claims.claim_status,
claims.claim_date
FROM claims
JOIN users ON claims.user_id=users.user_id
JOIN items ON claims.item_id=items.item_id;

-- =============================
-- VIEW MESSAGES
-- =============================
CREATE VIEW view_messages AS
SELECT
m.message_id,
u1.full_name AS sender,
u2.full_name AS receiver,
m.message,
m.sent_at
FROM messages m
JOIN users u1 ON m.sender_id=u1.user_id
JOIN users u2 ON m.receiver_id=u2.user_id;

-- =============================
-- VIEW MATCHED ITEMS
-- =============================
CREATE VIEW view_matches AS
SELECT
matches.match_id,
lost.item_name AS lost_item,
found.item_name AS found_item,
matches.match_status
FROM matches
JOIN items lost ON matches.lost_item_id=lost.item_id
JOIN items found ON matches.found_item_id=found.item_id;

-- =============================
-- VIEW NOTIFICATIONS
-- =============================
CREATE VIEW view_notifications AS
SELECT
notifications.notification_id,
users.full_name,
notifications.message,
notifications.created_at
FROM notifications
JOIN users ON notifications.user_id=users.user_id;