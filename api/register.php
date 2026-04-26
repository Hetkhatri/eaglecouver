<?php
// api/register.php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/config/db.php'; // Works locally and on Hostinger

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method']);
    exit;
}

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

$first_name = trim($data['first_name'] ?? '');
$last_name = trim($data['last_name'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

// Basic validations
if (empty($first_name) || empty($last_name) || empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid email address.']);
    exit;
}

if (strlen($password) < 6) {
    echo json_encode(['status' => 'error', 'message' => 'Password must be at least 6 characters long.']);
    exit;
}

try {
    // Only check if email exists; wait until after checking this to generate OTP
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['status' => 'error', 'message' => 'Email is already registered. Please sign in.']);
        exit;
    }

    // Generate Hash and OTP
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    $otp_code = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
    $otp_expiry = date('Y-m-d H:i:s', strtotime('+15 minutes'));

    // Insert user into database with OTP info
    $stmt = $pdo->prepare("INSERT INTO users (first_name, last_name, email, password_hash, role, is_verified, otp_code, otp_expiry) VALUES (?, ?, ?, ?, 'customer', 0, ?, ?)");
    $stmt->execute([$first_name, $last_name, $email, $password_hash, $otp_code, $otp_expiry]);

    // Send Actual Email via PHPMailer
    require_once __DIR__ . '/mailer.php';
    $emailSent = send_otp_email($email, $otp_code);

    // Notice we do NOT login the user yet in session. They must verify via OTP page first!
    if ($emailSent) {
        echo json_encode([
            'status' => 'success', 
            'message' => 'OTP sent to your email. Please verify.', 
            'requires_otp' => true
        ]);
    } else {
        echo json_encode([
            'status' => 'error', 
            'message' => 'Account created, but failed to send OTP email. Please try logging in to resend.', 
            'requires_otp' => true
        ]);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Registration failed: ' . $e->getMessage()]);
}
?>