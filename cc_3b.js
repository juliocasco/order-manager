// Step 1 Completed - Project Setup - I confirmed folder name and JavaScript file name are correct //

//Step 2 - Model the Inventory//

let Inventory = [
    {sku: "SKU-001", name: "Black Matte Suit", price: 199.99, stock: 100},
    {sku: "SKU-002", name: "Blue Navy Suit ", price: 189.99, stock: 200},
    {sku: "SKU-003", name: "Grey Suit", price: 159.99, stock: 150},
    {sku: "SKU-004", name: "Gold Matinee Suit", price: 179.99, stock: 120},
    {sku: "SKU-005", name: "White Solid Suit", price: 199.99, stock: 80}
]

//Log Summary of Inventory to Console//

console.log("Inventory Summary:");
Inventory.forEach(item => {
    console.log(`SKU: ${item.sku}, Name: ${item.name}, Price: $${item.price}, Stock: ${item.stock}`);
});

//Step 3 - Adding a New Product//
Inventory.push({sku: "SKU-006", name: "Red Velvet Suit", price: 209.99, stock: 50});

//Removing Product and logging Updated Inventory//
let removedProduct = Inventory.pop();
console.log("Removed Product:", removedProduct);

//Updating Price//
Inventory[0].price = 189.99; // Update price of the 1st product
console.log("New Price:", Inventory[0].price);

//Restocking Product//
Inventory[1].stock += 50; // Restock the 2nd product by adding 50 units
console.log("Updated Stock for SKU-002:", Inventory[1].stock);

//Step 4 - Create and Process Orders//

let Orders = [
    {orderId: "ORD-001", items: [{sku: "SKU-001", quantity: 2}, {sku: "SKU-003", quantity: 1}]},
    {orderId: "ORD-002", items: [{sku: "SKU-002", quantity: 3}]},
    {orderId: "ORD-003", items: [{sku: "SKU-004", quantity: 1}, {sku: "SKU-005", quantity: 2}]}
];

//Find Product Function//

const findProductBySKU = (sku) => {
    return Inventory.find(product => product.sku === sku) || null;
}
//Function to Process Orders//

console.log("Processing Orders:");
let total = 0;
const processOrder = (order) => {
    for (const item of order.items) {
        const product = Inventory.find(p => p.sku === item.sku);
        if (!product || product.stock < item.quantity) {
            return `Order ${order.orderId} Cannot be processed due to insufficient stock for SKU: ${item.sku}`;
        }
        total += product.price * item.quantity;
    }
    let orderTotal = total;
    total = 0; // Reset total for next order
    order.items.forEach(item => {
        const product = Inventory.find(p => p.sku === item.sku);
        product.stock -= item.quantity; // Update stock after processing order
        currentOrderTotal = product.price * item.quantity;
        console.log(`Processed ${item.quantity} of ${product.name} for Order ${order.orderId}. Item Total: $${currentOrderTotal.toFixed(2)}`);
    });
    return `Order ${order.orderId} processed successfully. Total: $${orderTotal.toFixed(2)}`;
};


//Call function for each order log//
orders.forEach(order => console.log(processOrder(order)));

//Step 5 //

const Totalinventory = Inventory.reduce((total, item) => total + (item.price * item.stock), 0);
console.log(`Total Inventory Value: $${Totalinventory.toFixed(2)}`);

const lowStockItems = Inventory.filter(item => item.stock < 5);
console.log("Low Stock Items:");

const priceList = Inventory.map(item => 'SKU: ${item.sku}, Name: ${item.name}, Price: $${item.price}');
console.log("Price List:");
priceList.forEach(item => console.log(item));





