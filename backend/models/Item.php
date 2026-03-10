<?php
class Item {
    public function __construct(private PDO $db) {}

    public function getAll(?string $query = null, ?string $status = null): array {
        $sql = 'SELECT i.*, c.category_name, l.location_name, u.full_name,
                       (SELECT image_path FROM item_images im WHERE im.item_id = i.item_id LIMIT 1) AS image_path
                FROM items i
                JOIN categories c ON i.category_id = c.category_id
                JOIN locations l ON i.location_id = l.location_id
                JOIN users u ON i.reported_by = u.user_id
                WHERE 1=1';

        $params = [];
        if ($query) {
            $sql .= ' AND (i.item_name LIKE :q_name OR i.description LIKE :q_desc OR l.location_name LIKE :q_location)';
            $search = "%{$query}%";
            $params[':q_name'] = $search;
            $params[':q_desc'] = $search;
            $params[':q_location'] = $search;
        }
        if ($status && in_array($status, ['lost', 'found'], true)) {
            $sql .= ' AND i.item_status = :status';
            $params[':status'] = $status;
        }

        $sql .= ' ORDER BY i.created_at DESC';
        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    public function getById(int $id): ?array {
        $stmt = $this->db->prepare(
            'SELECT i.*, c.category_name, l.location_name, u.full_name
             FROM items i
             JOIN categories c ON i.category_id = c.category_id
             JOIN locations l ON i.location_id = l.location_id
             JOIN users u ON i.reported_by = u.user_id
             WHERE i.item_id = :id LIMIT 1'
        );
        $stmt->execute([':id' => $id]);
        $item = $stmt->fetch();
        if (!$item) {
            return null;
        }

        $imagesStmt = $this->db->prepare('SELECT image_id, image_path FROM item_images WHERE item_id = :item_id');
        $imagesStmt->execute([':item_id' => $id]);
        $item['images'] = $imagesStmt->fetchAll();

        return $item;
    }

    public function create(array $payload, ?array $imageFile): int {
        $this->db->beginTransaction();
        try {
            $stmt = $this->db->prepare(
                'CALL add_item(:category_id, :item_name, :description, :item_status, :location_id, :reported_by)'
            );
            $stmt->execute([
                ':category_id' => $payload['category_id'],
                ':item_name' => $payload['item_name'],
                ':description' => $payload['description'] ?? '',
                ':item_status' => $payload['item_status'],
                ':location_id' => $payload['location_id'],
                ':reported_by' => $payload['reported_by'],
            ]);
            $stmt->closeCursor();

            $itemId = (int) $this->db->query('SELECT LAST_INSERT_ID()')->fetchColumn();

            $this->db->prepare('CALL add_report(:item_id, :report_type, :reported_by, :description)')->execute([
                ':item_id' => $itemId,
                ':report_type' => $payload['item_status'],
                ':reported_by' => $payload['reported_by'],
                ':description' => $payload['description'] ?? '',
            ]);

            if ($imageFile && !empty($imageFile['tmp_name'])) {
                $ext = strtolower(pathinfo($imageFile['name'], PATHINFO_EXTENSION));
                $safeExt = preg_replace('/[^a-z0-9]/', '', $ext) ?: 'jpg';
                $fileName = uniqid('item_', true) . '.' . $safeExt;
                $uploadDir = __DIR__ . '/../uploads';
                if (!is_dir($uploadDir)) {
                    mkdir($uploadDir, 0777, true);
                }
                $fullPath = $uploadDir . '/' . $fileName;
                move_uploaded_file($imageFile['tmp_name'], $fullPath);

                $relativePath = 'uploads/' . $fileName;
                $this->db->prepare('CALL add_item_image(:item_id, :image_path)')->execute([
                    ':item_id' => $itemId,
                    ':image_path' => $relativePath,
                ]);
            }

            $this->db->commit();
            return $itemId;
        } catch (Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function verifyItem(int $itemId, int $staffId, string $status): bool {
        $stmt = $this->db->prepare('CALL verify_item(:item_id, :staff_id, :status)');
        return $stmt->execute([
            ':item_id' => $itemId,
            ':staff_id' => $staffId,
            ':status' => $status,
        ]);
    }

    public function getCategories(): array {
        return $this->db->query('SELECT * FROM categories ORDER BY category_name')->fetchAll();
    }

    public function getLocations(): array {
        return $this->db->query('SELECT * FROM locations ORDER BY location_name')->fetchAll();
    }

    public function addCategory(string $name): bool {
        $stmt = $this->db->prepare('CALL add_category(:name)');
        return $stmt->execute([':name' => $name]);
    }

    public function addLocation(string $name, string $description): bool {
        $stmt = $this->db->prepare('CALL add_location(:name, :description)');
        return $stmt->execute([':name' => $name, ':description' => $description]);
    }
}
