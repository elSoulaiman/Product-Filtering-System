const products = [
    { name: "Laptop", category: "Electronics", price: 25000, inStock: true,  rating: 4.7 },
    { name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
    { name: "Smart Watch", category: "Electronics", price: 900, inStock: true,  rating: 4.5 },
    { name: "Headphones", category: "Electronics", price: 800, inStock: true,  rating: 3.9 },
    { name: "T-shirt", category: "Clothing", price: 350, inStock: true,  rating: 4.1 },
    { name: "Sneakers", category: "Clothing", price: 900, inStock: false, rating: 4.6 },
    { name: "Jacket", category: "Clothing", price: 1200, inStock: true,  rating: 4.8 },
    { name: "Backpack", category: "Accessories", price: 500, inStock: true,  rating: 4.3 },
    { name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
    { "id": 1, "name": "Laptop", "category": "Electronics", "price": 24100, "inStock": true, "rating": 4.6 },
    { "id": 2, "name": "Smartphone", "category": "Electronics", "price": 18900, "inStock": false, "rating": 4.3 },
    { "id": 3, "name": "Smart Watch", "category": "Electronics", "price": 1100, "inStock": true, "rating": 4.4 },
    { "id": 4, "name": "Headphones", "category": "Electronics", "price": 850, "inStock": true, "rating": 3.8 },
    { "id": 5, "name": "Tablet", "category": "Electronics", "price": 13000, "inStock": true, "rating": 4.2 },
    { "id": 6, "name": "Camera", "category": "Electronics", "price": 22000, "inStock": false, "rating": 4.5 },
    { "id": 7, "name": "Bluetooth Speaker", "category": "Electronics", "price": 1200, "inStock": true, "rating": 4.0 },
    { "id": 8, "name": "Gaming Mouse", "category": "Electronics", "price": 700, "inStock": true, "rating": 4.1 },
    { "id": 9, "name": "Keyboard", "category": "Electronics", "price": 900, "inStock": false, "rating": 3.9 },
    { "id": 10, "name": "Monitor", "category": "Electronics", "price": 7500, "inStock": true, "rating": 4.4 },
    { "id": 11, "name": "T-shirt", "category": "Clothing", "price": 350, "inStock": true, "rating": 4.1 },
    { "id": 12, "name": "Jacket", "category": "Clothing", "price": 1200, "inStock": true, "rating": 4.8 },
    { "id": 13, "name": "Sneakers", "category": "Clothing", "price": 900, "inStock": false, "rating": 4.6 },
    { "id": 14, "name": "Hoodie", "category": "Clothing", "price": 800, "inStock": true, "rating": 4.2 },
    { "id": 15, "name": "Jeans", "category": "Clothing", "price": 1100, "inStock": true, "rating": 4.3 },
    { "id": 16, "name": "Formal Shirt", "category": "Clothing", "price": 700, "inStock": false, "rating": 4.0 },
    { "id": 17, "name": "Shorts", "category": "Clothing", "price": 450, "inStock": true, "rating": 3.9 },
    { "id": 18, "name": "Track Pants", "category": "Clothing", "price": 600, "inStock": true, "rating": 4.1 },
    { "id": 19, "name": "Cap", "category": "Clothing", "price": 300, "inStock": true, "rating": 4.0 },
    { "id": 20, "name": "Socks", "category": "Clothing", "price": 150, "inStock": true, "rating": 3.8 },
    { "id": 21, "name": "Backpack", "category": "Accessories", "price": 500, "inStock": true, "rating": 4.3 },
    { "id": 22, "name": "Sunglasses", "category": "Accessories", "price": 700, "inStock": false, "rating": 3.7 },
    { "id": 23, "name": "Wallet", "category": "Accessories", "price": 300, "inStock": true, "rating": 4.2 },
    { "id": 24, "name": "Belt", "category": "Accessories", "price": 250, "inStock": true, "rating": 4.0 },
    { "id": 25, "name": "Watch Strap", "category": "Accessories", "price": 150, "inStock": true, "rating": 3.9 },
    { "id": 26, "name": "Handbag", "category": "Accessories", "price": 900, "inStock": false, "rating": 4.4 },
    { "id": 27, "name": "Travel Bag", "category": "Accessories", "price": 1200, "inStock": true, "rating": 4.6 },
    { "id": 28, "name": "Hat", "category": "Accessories", "price": 200, "inStock": true, "rating": 4.1 },
    { "id": 29, "name": "Keychain", "category": "Accessories", "price": 80, "inStock": true, "rating": 3.8 },
    { "id": 30, "name": "Necklace", "category": "Accessories", "price": 500, "inStock": false, "rating": 4.0 },
    { "id": 31, "name": "Power Bank", "category": "Electronics", "price": 1600, "inStock": true, "rating": 4.2 },
    { "id": 32, "name": "Wireless Charger", "category": "Electronics", "price": 900, "inStock": false, "rating": 3.9 },
    { "id": 33, "name": "VR Headset", "category": "Electronics", "price": 8500, "inStock": true, "rating": 4.5 },
    { "id": 34, "name": "Drone", "category": "Electronics", "price": 15000, "inStock": true, "rating": 4.6 },
    { "id": 35, "name": "USB Cable", "category": "Electronics", "price": 150, "inStock": true, "rating": 3.8 },
    { "id": 36, "name": "LED Light Strip", "category": "Electronics", "price": 400, "inStock": false, "rating": 4.0 },
    { "id": 37, "name": "Memory Card", "category": "Electronics", "price": 700, "inStock": true, "rating": 4.3 },
    { "id": 38, "name": "Gaming Keyboard", "category": "Electronics", "price": 2500, "inStock": true, "rating": 4.4 },
    { "id": 39, "name": "Webcam", "category": "Electronics", "price": 1400, "inStock": false, "rating": 4.1 },
    { "id": 40, "name": "Portable SSD", "category": "Electronics", "price": 6000, "inStock": true, "rating": 4.7 },
    { "id": 41, "name": "Kurta", "category": "Clothing", "price": 900, "inStock": true, "rating": 4.2 },
    { "id": 42, "name": "Blazer", "category": "Clothing", "price": 2500, "inStock": false, "rating": 4.5 },
    { "id": 43, "name": "Winter Coat", "category": "Clothing", "price": 3500, "inStock": true, "rating": 4.7 },
    { "id": 44, "name": "Raincoat", "category": "Clothing", "price": 800, "inStock": true, "rating": 4.1 },
    { "id": 45, "name": "Sports Wear", "category": "Clothing", "price": 1200, "inStock": false, "rating": 4.0 },
    { "id": 46, "name": "Gloves", "category": "Clothing", "price": 300, "inStock": true, "rating": 3.9 },
    { "id": 47, "name": "Scarf", "category": "Clothing", "price": 250, "inStock": true, "rating": 4.3 },
    { "id": 48, "name": "Leggings", "category": "Clothing", "price": 600, "inStock": true, "rating": 4.2 },
    { "id": 49, "name": "Sweatshirt", "category": "Clothing", "price": 900, "inStock": false, "rating": 4.4 },
    { "id": 50, "name": "Ethnic Dress", "category": "Clothing", "price": 1800, "inStock": true, "rating": 4.6 },
    { "id": 51, "name": "Bracelet", "category": "Accessories", "price": 200, "inStock": true, "rating": 4.0 },
    { "id": 52, "name": "Ring", "category": "Accessories", "price": 450, "inStock": false, "rating": 3.7 },
    { "id": 53, "name": "Earrings", "category": "Accessories", "price": 300, "inStock": true, "rating": 4.3 },
    { "id": 54, "name": "Travel Organizer", "category": "Accessories", "price": 700, "inStock": true, "rating": 4.2 },
    { "id": 55, "name": "Makeup Pouch", "category": "Accessories", "price": 350, "inStock": false, "rating": 4.1 },
    { "id": 56, "name": "Hairband", "category": "Accessories", "price": 120, "inStock": true, "rating": 3.9 },
    { "id": 57, "name": "Clutch Bag", "category": "Accessories", "price": 900, "inStock": true, "rating": 4.4 },
    { "id": 58, "name": "Bandana", "category": "Accessories", "price": 180, "inStock": true, "rating": 3.8 },
    { "id": 59, "name": "Brooch", "category": "Accessories", "price": 220, "inStock": false, "rating": 3.7 },
    { "id": 60, "name": "Cosmetic Case", "category": "Accessories", "price": 550, "inStock": true, "rating": 4.2 }
];
//availableProducts
const availableProducts = products.filter((product) => product.inStock);
console.log("Available products");
for (const product of availableProducts) {
    console.log(`✅ ${product.name} - ${product.price} EGP - ⭐ ${product.rating} `)
}
//priceProducts
const priceProducts = products.filter((product) => product.price < 1000);
console.log("Products under 1000 EGP");
for (const product of priceProducts) {
    console.log(`✅ ${product.name} - ${product.price} EGP - ⭐ ${product.rating} `)
}
//highRatingProducts
const highRatingProducts = products.filter((product) => product.rating >= 4.5);
console.log("Products with rating 4.5");
for (const product of highRatingProducts) {
    console.log(`✅ ${product.name} - ${product.price} EGP - ⭐ ${product.rating} `)
}
//ClothingProducts
const ClothingProducts = products.filter((product) => product.category === "Clothing" &&
                                                    product.inStock && 
                                                    product.price < 5000);
console.log("Clothing products in stock under 5000 EGP");
for (const product of ClothingProducts) {
    console.log(`✅ ${product.name} - ${product.price} EGP - ⭐ ${product.rating} `)
}                                                    