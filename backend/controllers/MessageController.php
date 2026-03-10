<?php
require_once __DIR__ . '/../models/Message.php';

class MessageController {
    public function __construct(private PDO $db) {}

    public function index(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $model = new Message($this->db);
        $this->respond($model->getForUser((int)$_SESSION['user_id']));
    }

    public function store(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $receiverId = (int)($data['receiver_id'] ?? 0);
        $message = trim($data['message'] ?? '');

        if ($receiverId <= 0 || $message === '') {
            $this->respond(['error' => 'receiver_id and message are required'], 422);
            return;
        }

        $model = new Message($this->db);
        $model->send((int)$_SESSION['user_id'], $receiverId, $message);
        $this->respond(['message' => 'Message sent'], 201);
    }

    private function respond(array $data, int $status = 200): void {
        http_response_code($status);
        echo json_encode($data);
    }
}