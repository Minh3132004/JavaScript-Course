console.log("Lab 3");

const product1 = {name : "Laptop" , price : 1200 , inStock : true };
const product2 = {name : "Smartphone" , price : 800 , inStock : false };
const product3 = {name : "Tablet" , price : 500 , inStock : true };
const product4 = {name : "Monitor" , price : 300 , inStock : true };
const product5 = {name : "Keyboard" , price : 100 , inStock : false };

const products = [product1 , product2 , product3 , product4 , product5 ];
console.log(products[0].name); // Laptop

products[1].price = 150 ;

products.forEach((product) => {
    console.log(`Product: ${product.name}, Price: ${product.price}, In Stock: ${product.inStock}`);
});

products.push({name : "Mouse" , price : 50 , inStock : true });

console.log("After adding new product:");
products.forEach((product) => {
    console.log(`Product: ${product.name}, Price: ${product.price}, In Stock: ${product.inStock}`);
});

products.pop(); // Xóa phần tử cuối mảng

console.log("After removing last product:");
products.forEach((product) => {
    console.log(`Product: ${product.name}, Price: ${product.price}, In Stock: ${product.inStock}`);
});

const priceProducts = products.map((product) => {
    return product.price ;
}
);

console.log("Product Prices:", priceProducts);

console.log("Filtered Products (In Stock):");
const newProducts = products.filter((product) => {
    return product.inStock === true ;
});
newProducts.forEach((product) => {
    console.log(`Product: ${product.name}, Price: ${product.price}, In Stock: ${product.inStock}`);
});