<?php
class User {
    private ?bool $hasProfileImageColumn = null;

    public function __construct(private PDO $db) {}

    public function create(string $fullName, string $email, string $phone, string $password, int $roleId = 2): bool {
        $hashed = password_hash($password, PASSWORD_BCRYPT);
        $stmt = $this->db->prepare('CALL add_user(:role_id, :full_name, :email, :phone, :password)');
        return $stmt->execute([
            ':role_id' => $roleId,
            ':full_name' => $fullName,
            ':email' => $email,
            ':phone' => $phone,
            ':password' => $hashed,
        ]);
    }

    public function findByEmail(string $email): ?array {
        $columns = $this->selectColumns();
        $stmt = $this->db->prepare(
            "SELECT {$columns}
             FROM users u
             JOIN roles r ON u.role_id = r.role_id
             WHERE u.email = :email LIMIT 1"
        );
        $stmt->execute([':email' => $email]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function getById(int $userId): ?array {
        $columns = $this->selectColumns(false);
        $stmt = $this->db->prepare(
            "SELECT {$columns}
             FROM users u
             JOIN roles r ON u.role_id = r.role_id
             WHERE u.user_id = :user_id LIMIT 1"
        );
        $stmt->execute([':user_id' => $userId]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function updateProfile(int $userId, array $data, ?string $profileImage = null): bool {
        $fields = ['full_name = :full_name', 'email = :email', 'phone = :phone'];
        $params = [
            ':full_name' => trim($data['full_name'] ?? ''),
            ':email' => trim($data['email'] ?? ''),
            ':phone' => trim($data['phone'] ?? ''),
            ':user_id' => $userId,
        ];

        if ($profileImage !== null && $this->hasProfileImageColumn()) {
            $fields[] = 'profile_image = :profile_image';
            $params[':profile_image'] = $profileImage;
        }

        $stmt = $this->db->prepare('UPDATE users SET ' . implode(', ', $fields) . ' WHERE user_id = :user_id');
        return $stmt->execute($params);
    }

    public function getAll(): array {
        $stmt = $this->db->query('SELECT * FROM view_users ORDER BY user_id DESC');
        return $stmt->fetchAll();
    }

    public function getNotifications(int $userId): array {
        $stmt = $this->db->prepare(
            'SELECT notification_id, user_id, message, is_read, created_at
             FROM notifications
             WHERE user_id = :user_id
             ORDER BY created_at DESC'
        );
        $stmt->execute([':user_id' => $userId]);
        return $stmt->fetchAll();
    }

    public function markNotificationsRead(int $userId): bool {
        $stmt = $this->db->prepare('UPDATE notifications SET is_read = 1 WHERE user_id = :user_id');
        return $stmt->execute([':user_id' => $userId]);
    }

    public function getActivityLogs(): array {
        $stmt = $this->db->query(
            'SELECT a.log_id, a.user_id, u.full_name, a.action, a.created_at
             FROM activity_logs a
             LEFT JOIN users u ON u.user_id = a.user_id
             ORDER BY a.created_at DESC'
        );
        return $stmt->fetchAll();
    }

    private function selectColumns(bool $withPassword = true): string {
        $base = [
            'u.user_id',
            'u.role_id',
            'u.full_name',
            'u.email',
            'u.phone',
        ];

        if ($withPassword) {
            $base[] = 'u.password';
        }

        $base[] = 'r.role_name';
        $base[] = $this->hasProfileImageColumn() ? 'u.profile_image' : 'NULL AS profile_image';

        return implode(', ', $base);
    }

    private function hasProfileImageColumn(): bool {
        if ($this->hasProfileImageColumn !== null) {
            return $this->hasProfileImageColumn;
        }

        try {
            $stmt = $this->db->query("SHOW COLUMNS FROM users LIKE 'profile_image'");
            $exists = (bool) $stmt->fetch();
            if (!$exists) {
                try {
                    $this->db->exec('ALTER TABLE users ADD COLUMN profile_image VARCHAR(255) NULL AFTER phone');
                } catch (Throwable $e) {
                }

                $checkStmt = $this->db->query("SHOW COLUMNS FROM users LIKE 'profile_image'");
                $exists = (bool) $checkStmt->fetch();
            }

            $this->hasProfileImageColumn = $exists;
            return $exists;
        } catch (Throwable $e) {
            $this->hasProfileImageColumn = false;
            return false;
        }
    }
}