<?php
require_once __DIR__ . '/../models/Item.php';

class ItemController {
    public function __construct(private PDO $db) {}

    public function index(): void {
        $query = $_GET['q'] ?? null;
        $status = $_GET['status'] ?? null;

        $model = new Item($this->db);
        $this->respond($model->getAll($query, $status));
    }

    public function show(int $id): void {
        $model = new Item($this->db);
        $item = $model->getById($id);
        if (!$item) {
            $this->respond(['error' => 'Item not found'], 404);
            return;
        }
        $this->respond($item);
    }

    public function store(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $isMultipart = isset($_SERVER['CONTENT_TYPE']) && str_contains($_SERVER['CONTENT_TYPE'], 'multipart/form-data');
        $payload = $isMultipart ? $_POST : (json_decode(file_get_contents('php://input'), true) ?? []);

        $required = ['category_id', 'item_name', 'item_status', 'location_id'];
        foreach ($required as $field) {
            if (empty($payload[$field])) {
                $this->respond(['error' => "{$field} is required"], 422);
                return;
            }
        }

        if (!in_array($payload['item_status'], ['lost', 'found'], true)) {
            $this->respond(['error' => 'item_status must be lost or found'], 422);
            return;
        }

        $payload['reported_by'] = (int)$_SESSION['user_id'];

        try {
            $model = new Item($this->db);
            $image = $_FILES['image'] ?? null;
            $itemId = $model->create($payload, $image);
            $this->respond(['message' => 'Item reported successfully', 'item_id' => $itemId], 201);
        } catch (Throwable $e) {
            $this->respond(['error' => 'Could not create item', 'details' => $e->getMessage()], 500);
        }
    }

    public function meta(): void {
        $model = new Item($this->db);
        $this->respond([
            'categories' => $model->getCategories(),
            'locations' => $model->getLocations(),
        ]);
    }

    public function verify(): void {
        if (empty($_SESSION['user_id'])) {
            $this->respond(['error' => 'Unauthorized'], 401);
            return;
        }

        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $itemId = (int)($data['item_id'] ?? 0);
        $status = $data['status'] ?? 'verified';

        if ($itemId <= 0) {
            $this->respond(['error' => 'item_id is required'], 422);
            return;
        }

        $model = new Item($this->db);
        $model->verifyItem($itemId, (int)$_SESSION['user_id'], $status);
        $this->respond(['message' => 'Verification submitted']);
    }

    public function addCategory(): void {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['category_name'])) {
            $this->respond(['error' => 'category_name is required'], 422);
            return;
        }

        $model = new Item($this->db);
        $model->addCategory($data['category_name']);
        $this->respond(['message' => 'Category created'], 201);
    }

    public function addLocation(): void {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['location_name'])) {
            $this->respond(['error' => 'location_name is required'], 422);
            return;
        }

        $model = new Item($this->db);
        $model->addLocation($data['location_name'], $data['description'] ?? '');
        $this->respond(['message' => 'Location created'], 201);
    }

    private function respond(array $data, int $status = 200): void {
        http_response_code($status);
        echo json_encode($data);
    }
}