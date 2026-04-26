<?php
// api/resend_otp.php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data['email'] ?? '');

if (empty($email)) {
    echo json_encode(['status' => 'error', 'message' => 'Email is required.']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, is_verified FROM users WHERE email = ?");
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

    // Generate New OTP
    $otp_code = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
    $otp_expiry = date('Y-m-d H:i:s', strtotime('+15 minutes'));

    // Update DB
    $updateStmt = $pdo->prepare("UPDATE users SET otp_code = ?, otp_expiry = ? WHERE email = ?");
    $updateStmt->execute([$otp_code, $otp_expiry, $email]);

    // Send Actual Email via PHPMailer
    require_once __DIR__ . '/mailer.php';
    $emailSent = send_otp_email($email, $otp_code);

    if ($emailSent) {
        echo json_encode(['status' => 'success', 'message' => 'New OTP sent to email.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to send OTP email system.']);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Failed to resend OTP: ' . $e->getMessage()]);
}
?>