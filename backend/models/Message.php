<?php
class Message {
    public function __construct(private PDO $db) {}

    public function send(int $senderId, int $receiverId, string $message): bool {
        $stmt = $this->db->prepare('CALL send_message(:sender_id, :receiver_id, :message)');
        return $stmt->execute([
            ':sender_id' => $senderId,
            ':receiver_id' => $receiverId,
            ':message' => $message,
        ]);
    }

    public function getForUser(int $userId): array {
        $stmt = $this->db->prepare(
            'SELECT m.message_id, m.sender_id, s.full_name AS sender_name,
                    m.receiver_id, r.full_name AS receiver_name,
                    m.message, m.sent_at
             FROM messages m
             JOIN users s ON s.user_id = m.sender_id
             JOIN users r ON r.user_id = m.receiver_id
             WHERE m.sender_id = :sender_id OR m.receiver_id = :receiver_id
             ORDER BY m.sent_at DESC'
        );
        $stmt->execute([
            ':sender_id' => $userId,
            ':receiver_id' => $userId,
        ]);
        return $stmt->fetchAll();
    }
}
