// Fetch products directly from the database fully synchronously
// (temporary bridge to avoid breaking 15 HTML files right now)
try {
  var request = new XMLHttpRequest();
  // Call the PHP API (absolute path ensures it works from pages/ or root)
  var apiUrl = window.location.pathname.includes("/pages/")
    ? "../api/get_products.php"
    : "api/get_products.php";

  request.open("GET", apiUrl, false); // `false` makes the request synchronous
  request.send(null);

  if (request.status === 200) {
    window.PRODUCTS = JSON.parse(request.responseText);
  } else {
    console.error("Failed to fetch products from DB, fallback to empty array.");
    window.PRODUCTS = [];
  }
} catch (e) {
  console.error("API Fetch Error:", e);
  window.PRODUCTS = [];
}

window.getProduct = (id) => window.PRODUCTS.find((p) => p.id === id);
