DELIMITER //

-- =================================
-- TRIGGER: LOG NEW USER
-- =================================
CREATE TRIGGER trg_new_user
AFTER INSERT ON users
FOR EACH ROW
BEGIN
INSERT INTO activity_logs(user_id,action)
VALUES(NEW.user_id,'New user registered');
END //

-- =================================
-- TRIGGER: ITEM REPORTED
-- =================================
CREATE TRIGGER trg_item_report
AFTER INSERT ON items
FOR EACH ROW
BEGIN
INSERT INTO notifications(user_id,message)
VALUES(NEW.reported_by,'Your item report has been submitted');
END //

-- =================================
-- TRIGGER: CLAIM CREATED
-- =================================
CREATE TRIGGER trg_claim_created
AFTER INSERT ON claims
FOR EACH ROW
BEGIN
INSERT INTO notifications(user_id,message)
VALUES(NEW.user_id,'Your claim request has been sent');
END //

-- =================================
-- TRIGGER: MATCH CREATED
-- =================================
CREATE TRIGGER trg_item_match
AFTER INSERT ON matches
FOR EACH ROW
BEGIN
UPDATE items
SET status='matched'
WHERE item_id=NEW.lost_item_id OR item_id=NEW.found_item_id;
END //

-- =================================
-- TRIGGER: ITEM VERIFIED
-- =================================
CREATE TRIGGER trg_item_verified
AFTER INSERT ON verifications
FOR EACH ROW
BEGIN
INSERT INTO activity_logs(user_id,action)
VALUES(NEW.verified_by,'Item verification completed');
END //

-- =================================
-- TRIGGER: MESSAGE SENT
-- =================================
CREATE TRIGGER trg_message_sent
AFTER INSERT ON messages
FOR EACH ROW
BEGIN
INSERT INTO notifications(user_id,message)
VALUES(NEW.receiver_id,'You received a new message');
END //

DELIMITER ;