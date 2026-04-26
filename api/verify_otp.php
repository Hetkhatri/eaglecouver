<?php
// api/verify_otp.php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data['email'] ?? '');
$otp = trim($data['otp_code'] ?? '');

if (empty($email) || empty($otp)) {
    echo json_encode(['status' => 'error', 'message' => 'Email and OTP are required.']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, first_name, role, otp_code, otp_expiry, is_verified FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(['status' => 'error', 'message' => 'User not found.']);
        exit;
    }

    if ($user['is_verified'] == 1) {
        echo json_encode(['status' => 'error', 'message' => 'User is already verified. You can log in.']);
        exit;
    }

    if ($user['otp_code'] !== $otp) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid OTP code.']);
        exit;
    }

    if (strtotime($user['otp_expiry']) < time()) {
        echo json_encode(['status' => 'error', 'message' => 'OTP has expired. Please request a new one.']);
        exit;
    }

    // OTP belongs to the user and is valid! Update the DB.
    $updateStmt = $pdo->prepare("UPDATE users SET is_verified = 1, otp_code = NULL, otp_expiry = NULL WHERE id = ?");
    $updateStmt->execute([$user['id']]);

    // Setup the user's logged-in session immediately!
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['first_name'] = $user['first_name'];
    $_SESSION['role'] = $user['role'];

    echo json_encode(['status' => 'success', 'message' => 'Email verified successfully. Logging you in...']);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Verification failed: ' . $e->getMessage()]);
}
?>