<?php
session_start();
header('Content-Type: application/json');
require_once dirname(__DIR__) . '/api/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Unauthorized']);
    exit;
}

try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS addresses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        label VARCHAR(50) DEFAULT 'Home',
        recipient_name VARCHAR(100) NOT NULL,
        address_line1 VARCHAR(255) NOT NULL,
        address_line2 VARCHAR(255),
        city VARCHAR(100) NOT NULL,
        state VARCHAR(100),
        postal_code VARCHAR(20) NOT NULL,
        country VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        is_default TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");
} catch (PDOException $e) {}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid data']);
    exit;
}

try {
    $is_default = !empty($data['is_default']) ? 1 : 0;

    $check = $pdo->prepare("SELECT COUNT(*) FROM addresses WHERE user_id = ?");
    $check->execute([$_SESSION['user_id']]);
    if ($check->fetchColumn() == 0) {
        $is_default = 1;
    }

    if ($is_default) {
        $stmt = $pdo->prepare("UPDATE addresses SET is_default = 0 WHERE user_id = ?");
        $stmt->execute([$_SESSION['user_id']]);
    }

    $stmt = $pdo->prepare("INSERT INTO addresses (user_id, label, recipient_name, address_line1, address_line2, city, state, postal_code, country, phone, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $_SESSION['user_id'],
        $data['label'] ?? 'Home',
        $data['recipient_name'] ?? '',
        $data['address_line1'] ?? '',
        $data['address_line2'] ?? '',
        $data['city'] ?? '',
        $data['state'] ?? '',
        $data['postal_code'] ?? '',
        $data['country'] ?? '',
        $data['phone'] ?? '',
        $is_default
    ]);

    echo json_encode(['status' => 'success', 'message' => 'Address added']);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}

session_start();
header('Content-Type: application/json');
require_once dirname(__DIR__) . '/api/config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Unauthorized']);
    exit;
}

// Create table if not exists safely
try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS addresses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        label VARCHAR(50) DEFAULT 'Home',
        recipient_name VARCHAR(100) NOT NULL,
        address_line1 VARCHAR(255) NOT NULL,
        address_line2 VARCHAR(255),
        city VARCHAR(100) NOT NULL,
        state VARCHAR(100),
        postal_code VARCHAR(20) NOT NULL,
        country VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        is_default TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");
} catch (PDOException $e) {}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid data']);
    exit;
}

try {
    // If setting as default, unset others first
    if (!empty($data['is_default'])) {
        $stmt = $pdo->prepare("UPDATE addresses SET is_default = 0 WHERE user_id = ?");
        $stmt->execute([$_SESSION['user_id']]);
    } else {
        // If this is the first address, make it default
        $check = $pdo->prepare("SELECT COUNT(*) FROM addresses WHERE user_id = ?");
        $check->execute([$_SESSION['user_id']]);
        if ($check->fetchColumn() == 0) {
            $data['is_default'] = 1;
        }
    }

    $stmt = $pdo->prepare("INSERT INTO addresses (user_id, label, recipient_name, address_line1, address_line2, city, state, postal_code, country, phone, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $_SESSION['user_id'],
        $data['label'] ?? 'Home',
        $data['recipient_name'] ?? '',
        $data['address_line1'] ?? '',
        $data['address_line2'] ?? '',
        $data['city'] ?? '',
        $data['state'] ?? '',
        $data['postal_code'] ?? '',
        $data['country'] ?? '',
        $data['phone'] ?? '',
        !empty($data['is_default']) ? 1 : 0
    ]);

    echo json_encode(['status' => 'success', 'message' => 'Address added']);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
