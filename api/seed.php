<?php
// api/seed.php - Run this once in your browser to populate the database
require_once 'config/db.php';

try {
    // 0. Ensure product_details table exists before we try to truncate it
    $pdo->exec("CREATE TABLE IF NOT EXISTS product_details (id INT AUTO_INCREMENT PRIMARY KEY, product_id VARCHAR(100), detail_text VARCHAR(255), FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE)");

    // 1. Clear existing data to prevent duplicates (optional, safe for first run)
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");
    $pdo->exec("TRUNCATE TABLE product_sizes");
    $pdo->exec("TRUNCATE TABLE product_details");
    $pdo->exec("TRUNCATE TABLE products");
    $pdo->exec("TRUNCATE TABLE categories");
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");

    // 2. Insert Categories
    $categories = ['Women', 'Men', 'Accessories'];
    $catIds = [];
    $stmtCategory = $pdo->prepare("INSERT INTO categories (name, slug) VALUES (?, ?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)");
    foreach ($categories as $cat) {
        $slug = strtolower($cat);
        $stmtCategory->execute([$cat, $slug]);
        $catIds[$cat] = $pdo->lastInsertId();
    }

    // 3. Products Data from your data.js
    $products = [
        [
            "id" => "auree-cashmere-coat",
            "name" => "eagle clavour Cashmere Coat",
            "category" => "Women",
            "price" => 2480,
            "sizes" => ["XS", "S", "M", "L", "XL"],
            "image_1" => "assets/product-1-front.jpg",
            "image_2" => "assets/product-1-back.jpg",
            "description" => "An effortless silhouette in pure ivory cashmere. Hand-finished in our Florentine Studio, the eagle clavour coat is the quiet statement of a season – soft to the touch, structured in line.",
            "details" => ["Elevated cotton-blend fabric", "Designed for structure and longevity", "Balanced for comfort and performance", "Precision-finished construction"]
        ],
        [
            "id" => "noir-silk-gown",
            "name" => "Noir Silk Gown",
            "category" => "Women",
            "price" => 3150,
            "sizes" => ["XS", "S", "M", "L"],
            "image_1" => "assets/product-2-front.jpg",
            "image_2" => "assets/product-2-back.jpg",
            "description" => "A bias-cut floor-length gown in liquid black silk. Sculpted at the waist with an architectural drape – designed for the rare, considered evening.",
            "details" => ["100% silk satin", "Bias-cut construction", "Concealed back zip"]
        ],
        [
            "id" => "monogram-leather-tote",
            "name" => "eagle clavour Leather Tote",
            "category" => "Women",
            "price" => 1980,
            "sizes" => ["One Size"],
            "image_1" => "assets/product-3-front.jpg",
            "image_2" => "assets/product-3-back.jpg",
            "description" => "Saddle-grade calfskin in deep cacao, crowned with brushed gold hardware. The eagle clavour tote is built to outlast trend – a daily companion of considerable weight.",
            "details" => ["Full-grain calfskin", "Brushed gold hardware", "Suede-lined interior"]
        ],
        [
            "id" => "Studio-wool-blazer",
            "name" => "Studio Wool Blazer",
            "category" => "Women",
            "price" => 1890,
            "sizes" => ["46", "48", "50", "52", "54"],
            "image_1" => "assets/product-4-front.jpg",
            "image_2" => "assets/product-4-back.jpg",
            "description" => "A single-breasted silhouette in midnight virgin wool, cut close at the shoulder and softly tapered. The cornerstone of a considered wardrobe.",
            "details" => ["Virgin wool from Biella", "Half-canvas construction", "Bemberg lining"]
        ],
        [
            "id" => "soie-blouse",
            "name" => "Soie Sleeveless Blouse",
            "category" => "Women",
            "price" => 690,
            "sizes" => ["XS", "S", "M", "L"],
            "image_1" => "assets/product-5-front.jpg",
            "image_2" => "assets/product-5-back.jpg",
            "description" => "An ivory silk crêpe blouse with a clean point collar – softness rendered with discipline. Designed to layer beneath tailoring or stand alone.",
            "details" => ["100% silk crêpe de chine", "Mother-of-pearl buttons", "French seams throughout", "Made in Portugal"]
        ],
        [
            "id" => "trench-iconique",
            "name" => "Trench Iconique",
            "category" => "Women",
            "price" => 2290,
            "sizes" => ["XS", "S", "M", "L", "XL"],
            "image_1" => "assets/product-6-front.jpg",
            "image_2" => "assets/product-6-back.jpg",
            "description" => "Our reinterpretation of the house trench – gabardine cotton with a refined waist, storm flap and tortoise-buckle belt. A timeless object, quietly evolved.",
            "details" => ["Cotton gabardine", "Removable belt", "Horn-effect buttons"]
        ]
    ];

    $stmtProduct = $pdo->prepare("INSERT INTO products (id, name, category_id, price, description, image_1, image_2, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'active')");
    $stmtSize = $pdo->prepare("INSERT INTO product_sizes (product_id, size_name) VALUES (?, ?)");
    
    $stmtDetail = $pdo->prepare("INSERT INTO product_details (product_id, detail_text) VALUES (?, ?)");

    foreach ($products as $p) {
        $catId = $catIds[$p['category']];
        $stmtProduct->execute([$p['id'], $p['name'], $catId, $p['price'], $p['description'], $p['image_1'], $p['image_2']]);

        foreach ($p['sizes'] as $size) {
            $stmtSize->execute([$p['id'], $size]);
        }

        if (isset($p['details'])) {
            foreach ($p['details'] as $detail) {
                $stmtDetail->execute([$p['id'], $detail]);
            }
        }
    }

    echo json_encode(['status' => 'success', 'message' => 'Database seeded successfully with eagle clavour products!']);

} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => 'Seeding failed: ' . $e->getMessage()]);
}
?>