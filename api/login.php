<?php
// api/login.php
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

$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if (empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Please provide both email and password.']);
    exit;
}

try {
    // Find the user by Email
    $stmt = $pdo->prepare("SELECT id, first_name, password_hash, role, is_verified FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // Validate the password
    if ($user && password_verify($password, $user['password_hash'])) {
        
        // Check verification first
        if ($user['is_verified'] == 0) {
            echo json_encode([
                'status' => 'error', 
                'message' => 'Please verify your email first.',
                'requires_otp' => true,
                'email' => $email // To help the JS immediately ask them for an OTP again
            ]);
            exit;
        }

        // Password correct & Verified, start the session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['first_name'] = $user['first_name'];
        $_SESSION['role'] = $user['role'];

        // Optionally handle "Remember Me" here using cookies and tokens (advanced later)
        
        echo json_encode([
            'status' => 'success', 
            'message' => 'Login successful', 
            'role' => $user['role'] // Passing back the role lets JS redirect admins if needed
        ]);
        exit;
    }

    // Generic error message for security (don't reveal if it was the email or password)
    echo json_encode(['status' => 'error', 'message' => 'Invalid email or password.']);
    
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Login failed: ' . $e->getMessage()]);
}
?>