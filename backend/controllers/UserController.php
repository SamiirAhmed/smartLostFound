<?php
require_once __DIR__ . '/../models/User.php';

class UserController {
    public function __construct(private PDO $db) {}

    public function register(): void {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['full_name']) || empty($data['email']) || empty($data['password'])) {
            $this->respond(['error' => 'full_name, email and password are required'], 422);
            return;
        }

        $model = new User($this->db);
        if ($model->findByEmail($data['email'])) {
            $this->respond(['error' => 'Email already exists'], 409);
            return;
        }

        $created = $model->create(
            trim($data['full_name']),
            trim($data['email']),
            trim($data['phone'] ?? ''),
            $data['password'],
            2
        );

        if (!$created) {
            $this->respond(['error' => 'Registration failed'], 500);
            return;
        }

        $this->respond(['message' => 'Registration successful'], 201);
    }

    public function login(): void {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['email']) || empty($data['password'])) {
            $this->respond(['error' => 'Email and password are required'], 422);
            return;
        }

        $model = new User($this->db);
        $user = $model->findByEmail(trim($data['email']));
        if (!$user) {
            $this->respond(['error' => 'Invalid credentials'], 401);
            return;
        }

        $valid = password_verify($data['password'], $user['password']) || $data['password'] === $user['password'];
        if (!$valid) {
            $this->respond(['error' => 'Invalid credentials'], 401);
            return;
        }

        session_regenerate_id(true);
        $_SESSION['user_id'] = (int)$user['user_id'];
        $_SESSION['role'] = $user['role_name'];

        unset($user['password']);
        $this->respond([
            'message' => 'Login successful',
            'user' => $user,
        ]);
    }

    public function session(): void {
        if (!$this->isAuthenticated()) {
            $this->respond(['user' => null], 401);
            return;
        }

        $model = new User($this->db);
        $user = $model->getById((int)$_SESSION['user_id']);

        if (!$user) {
            $this->respond(['user' => null], 401);
            return;
        }

        $this->respond(['user' => $user]);
    }

    public function profile(): void {
        if (!$this->isAuthenticated()) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $model = new User($this->db);
        $user = $model->getById((int)$_SESSION['user_id']);
        $this->respond(['user' => $user]);
    }

    public function updateProfile(): void {
        if (!$this->isAuthenticated()) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $isMultipart = isset($_SERVER['CONTENT_TYPE']) && str_contains($_SERVER['CONTENT_TYPE'], 'multipart/form-data');
        $data = $isMultipart ? $_POST : (json_decode(file_get_contents('php://input'), true) ?? []);

        $model = new User($this->db);
        $current = $model->getById((int)$_SESSION['user_id']);
        if (!$current) {
            $this->respond(['error' => 'User not found'], 404);
            return;
        }

        $payload = [
            'full_name' => trim($data['full_name'] ?? $current['full_name']),
            'email' => trim($data['email'] ?? $current['email']),
            'phone' => trim($data['phone'] ?? ($current['phone'] ?? '')),
        ];

        if ($payload['full_name'] === '' || $payload['email'] === '') {
            $this->respond(['error' => 'full_name and email are required'], 422);
            return;
        }

        $profileImage = null;
        $file = $_FILES['profile_image'] ?? null;
        if ($file && !empty($file['tmp_name'])) {
            $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
            $safeExt = preg_replace('/[^a-z0-9]/', '', $ext) ?: 'jpg';
            $fileName = uniqid('profile_', true) . '.' . $safeExt;
            $uploadDir = __DIR__ . '/../uploads';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }
            $destination = $uploadDir . '/' . $fileName;
            move_uploaded_file($file['tmp_name'], $destination);
            $profileImage = 'uploads/' . $fileName;
        }

        try {
            $model->updateProfile((int)$_SESSION['user_id'], $payload, $profileImage);
            $updated = $model->getById((int)$_SESSION['user_id']);
            $this->respond(['message' => 'Profile updated', 'user' => $updated]);
        } catch (Throwable $e) {
            $this->respond(['error' => 'Profile update failed', 'details' => $e->getMessage()], 500);
        }
    }

    public function logout(): void {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
        }
        session_destroy();
        $this->respond(['message' => 'Logged out']);
    }

    public function notifications(): void {
        if (!$this->isAuthenticated()) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $model = new User($this->db);
        $this->respond($model->getNotifications((int)$_SESSION['user_id']));
    }

    public function markNotificationsRead(): void {
        if (!$this->isAuthenticated()) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $model = new User($this->db);
        $model->markNotificationsRead((int)$_SESSION['user_id']);
        $this->respond(['message' => 'Notifications marked as read']);
    }

    public function users(): void {
        $model = new User($this->db);
        $this->respond($model->getAll());
    }

    public function activityLogs(): void {
        $model = new User($this->db);
        $this->respond($model->getActivityLogs());
    }

    private function isAuthenticated(): bool {
        return !empty($_SESSION['user_id']);
    }

    private function respond(array $data, int $status = 200): void {
        http_response_code($status);
        echo json_encode($data);
    }
}