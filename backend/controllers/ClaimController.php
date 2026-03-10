<?php
require_once __DIR__ . '/../models/Claim.php';

class ClaimController {
    public function __construct(private PDO $db) {}

    public function store(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $itemId = (int)($data['item_id'] ?? 0);
        $description = trim($data['claim_description'] ?? '');

        if ($itemId <= 0 || $description === '') {
            $this->respond(['error' => 'item_id and claim_description are required'], 422);
            return;
        }

        $model = new Claim($this->db);
        $model->create($itemId, (int)$_SESSION['user_id'], $description);
        $this->respond(['message' => 'Claim submitted'], 201);
    }

    public function index(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $model = new Claim($this->db);
        $claims = (($_SESSION['role'] ?? '') === 'Admin') ? $model->getAll() : $model->getByUser((int)$_SESSION['user_id']);
        $this->respond($claims);
    }

    public function updateStatus(): void {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $claimId = (int)($data['claim_id'] ?? 0);
        $status = $data['claim_status'] ?? '';

        if ($claimId <= 0 || !in_array($status, ['pending', 'approved', 'rejected'], true)) {
            $this->respond(['error' => 'Valid claim_id and claim_status are required'], 422);
            return;
        }

        $model = new Claim($this->db);
        $model->updateStatus($claimId, $status);
        $this->respond(['message' => 'Claim status updated']);
    }

    private function respond(array $data, int $status = 200): void {
        http_response_code($status);
        echo json_encode($data);
    }
}