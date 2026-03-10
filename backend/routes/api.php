<?php
require_once __DIR__ . '/../controllers/UserController.php';
require_once __DIR__ . '/../controllers/ItemController.php';
require_once __DIR__ . '/../controllers/ClaimController.php';
require_once __DIR__ . '/../controllers/MessageController.php';

function requireSession(): bool {
    if (empty($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized']);
        return false;
    }
    return true;
}

function requireRole(array $roles): bool {
    if (!requireSession()) {
        return false;
    }

    $role = $_SESSION['role'] ?? '';
    if (!in_array($role, $roles, true)) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        return false;
    }

    return true;
}

function handleRequest(PDO $db): void {
    $method = $_SERVER['REQUEST_METHOD'];
    $requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';

    $apiPos = strpos($requestUri, '/api');
    $path = $apiPos !== false ? substr($requestUri, $apiPos) : $requestUri;

    $userController = new UserController($db);
    $itemController = new ItemController($db);
    $claimController = new ClaimController($db);
    $messageController = new MessageController($db);

    if ($method === 'POST' && $path === '/api/register') {
        $userController->register();
        return;
    }

    if ($method === 'POST' && $path === '/api/login') {
        $userController->login();
        return;
    }

    if ($method === 'POST' && $path === '/api/logout') {
        if (!requireSession()) return;
        $userController->logout();
        return;
    }

    if ($method === 'GET' && $path === '/api/session') {
        $userController->session();
        return;
    }

    if ($method === 'GET' && $path === '/api/profile') {
        if (!requireSession()) return;
        $userController->profile();
        return;
    }

    if ($method === 'POST' && $path === '/api/profile') {
        if (!requireSession()) return;
        $userController->updateProfile();
        return;
    }

    if ($method === 'GET' && $path === '/api/items') {
        if (!requireSession()) return;
        $itemController->index();
        return;
    }

    if ($method === 'POST' && $path === '/api/items') {
        if (!requireSession()) return;
        $itemController->store();
        return;
    }

    if ($method === 'GET' && preg_match('#^/api/items/(\d+)$#', $path, $matches)) {
        if (!requireSession()) return;
        $itemController->show((int)$matches[1]);
        return;
    }

    if ($method === 'POST' && $path === '/api/claim') {
        if (!requireSession()) return;
        $claimController->store();
        return;
    }

    if ($method === 'GET' && $path === '/api/claims') {
        if (!requireSession()) return;
        $claimController->index();
        return;
    }

    if ($method === 'PATCH' && $path === '/api/claims/status') {
        if (!requireRole(['Admin'])) return;
        $claimController->updateStatus();
        return;
    }

    if ($method === 'GET' && $path === '/api/messages') {
        if (!requireSession()) return;
        $messageController->index();
        return;
    }

    if ($method === 'POST' && $path === '/api/messages') {
        if (!requireSession()) return;
        $messageController->store();
        return;
    }

    if ($method === 'GET' && $path === '/api/notifications') {
        if (!requireSession()) return;
        $userController->notifications();
        return;
    }

    if ($method === 'PATCH' && $path === '/api/notifications/read') {
        if (!requireSession()) return;
        $userController->markNotificationsRead();
        return;
    }

    if ($method === 'GET' && $path === '/api/meta') {
        if (!requireSession()) return;
        $itemController->meta();
        return;
    }

    if ($method === 'POST' && $path === '/api/staff/verify') {
        if (!requireRole(['Staff', 'Admin'])) return;
        $itemController->verify();
        return;
    }

    if ($method === 'GET' && $path === '/api/admin/users') {
        if (!requireRole(['Admin'])) return;
        $userController->users();
        return;
    }

    if ($method === 'GET' && $path === '/api/admin/logs') {
        if (!requireRole(['Admin'])) return;
        $userController->activityLogs();
        return;
    }

    if ($method === 'POST' && $path === '/api/admin/categories') {
        if (!requireRole(['Admin'])) return;
        $itemController->addCategory();
        return;
    }

    if ($method === 'POST' && $path === '/api/admin/locations') {
        if (!requireRole(['Admin'])) return;
        $itemController->addLocation();
        return;
    }

    http_response_code(404);
    echo json_encode(['error' => 'Route not found']);
}
