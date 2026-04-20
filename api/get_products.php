<?php
// api/get_products.php
header('Content-Type: application/json');
require_once 'config/db.php';

try {
    // 1. Fetch Products Joined with Categories
    $stmt = $pdo->query("
        SELECT 
            p.id, p.name, p.price, p.description, 
            p.image_1 as front, p.image_2 as back, 
            c.name as category 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.status = 'active'
    ");
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 2. Fetch Sizes and Details for each product
    // (A quicker way is group_concat, but prepared statements inside the loop is fine for a small catalogue)
    $stmtSizes = $pdo->prepare("SELECT size_name FROM product_sizes WHERE product_id = ?");
    $stmtDetails = $pdo->prepare("SELECT detail_text FROM product_details WHERE product_id = ?");

    foreach ($products as &$product) {
        // Price should be a numeric/integer value for JS math to work cleanly
        $product['price'] = (float)$product['price'];

        // Get sizes
        $stmtSizes->execute([$product['id']]);
        $product['sizes'] = $stmtSizes->fetchAll(PDO::FETCH_COLUMN);

        // Get details
        $stmtDetails->execute([$product['id']]);
        $product['details'] = $stmtDetails->fetchAll(PDO::FETCH_COLUMN);
    }

    echo json_encode($products);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>