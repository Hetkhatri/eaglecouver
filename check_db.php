<?php
require __DIR__ . "/api/config/db.php";
$stmt = $pdo->query("SHOW COLUMNS FROM users");
print_r($stmt->fetchAll(PDO::FETCH_ASSOC));
?>