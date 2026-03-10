<?php
class Claim {
    public function __construct(private PDO $db) {}

    public function create(int $itemId, int $userId, string $description): bool {
        $stmt = $this->db->prepare('CALL add_claim(:item_id, :user_id, :description)');
        return $stmt->execute([
            ':item_id' => $itemId,
            ':user_id' => $userId,
            ':description' => $description,
        ]);
    }

    public function getByUser(int $userId): array {
        $stmt = $this->db->prepare(
            'SELECT c.claim_id, c.item_id, c.claim_description, c.claim_status, c.claim_date, i.item_name
             FROM claims c
             JOIN items i ON i.item_id = c.item_id
             WHERE c.user_id = :user_id
             ORDER BY c.claim_date DESC'
        );
        $stmt->execute([':user_id' => $userId]);
        return $stmt->fetchAll();
    }

    public function getAll(): array {
        return $this->db->query('SELECT * FROM view_claims ORDER BY claim_date DESC')->fetchAll();
    }

    public function updateStatus(int $claimId, string $status): bool {
        $stmt = $this->db->prepare('UPDATE claims SET claim_status = :status WHERE claim_id = :claim_id');
        return $stmt->execute([
            ':status' => $status,
            ':claim_id' => $claimId,
        ]);
    }
}