

const products = [ 
    {name: "Laptop" , category: "Electronics" , price: 25000 , instock: true , rating: 4.7},
    {name: "SmartPhone" , category: "Electronics" , price: 15000 , instock: false , rating: 4.2},
    {name: "Smart Watch" , category: "Electronics" , price: 900 , instock: true , rating: 4.5},
    {name: "HeadPhones" , category: "Electronics" , price: 800 , instock: true , rating: 3.9},
    {name: "T-Shirt" , category: "Clothing" , price: 350 , instock: true , rating: 4.1},
    {name: "Sneakers" , category: "Clothing" , price: 900 , instock: false , rating: 4.6},
    {name: "Jacket" , category: "Clothing" , price: 1200 , instock: true , rating: 4.8},
    {name: "BackPack" , category: "Accessories" , price: 500 , instock: true , rating: 4.3},
    {name: "SunGlasses" , category: "Accessories" , price: 700 , instock: false , rating: 3.7}
    
]


let instock = products.filter((product) => product.instock );
let lessPrice = products.filter((product) => product.price < 1000);
let moreRating = products.filter((product) => product.rating >= 4.5);
let bestSelling = products.filter((product) => product.category == "Electronics" && product.price < 5000 && product.instock);

function print (title , arr ){
    console.log(`\n ${title}`);

    arr.forEach((product) => {
        console.log (`✅${product.name} - ${product.price} - ⭐ ${product.rating} `)
    });
}

print ("🟢 المنتجات  المتوفرة  " , instock )
print ("⭐المنتجات الارخص من 1000 جنيه  " , lessPrice )
print ("💰 المنتجات ذات التقييم العالى  " , moreRating )
print ("🛒الكترونيات اقل من 5000 جنيه  " , bestSelling )




// console.log ("المنتجات المتوفرة في المتجر")
// let instock = products.filter((product) => product.instock );
// instock.forEach((product) => {
//     console.table (`${product.name}-${product.price} EGP-${product.rating} `)
// })


// console.log ("المنتجات الاقل من 1000 جنيه")
// let lessPrice = products.filter((product) => product.price < 1000);
// lessPrice.forEach((product) => {
//     console.log (`${product.name}-${product.price} EGP `)
// })

// console.log ("المنتجات ذات التقييم الاعلى ")
// let moreRating = products.filter((product) => product.rating > 4.5)
// moreRating.forEach((product) => {
//     console.log (`${product.name}-${product.rating} `)
// })

// console.log ("المنتجات الاكثر مبيعا ")
// let bestSelling = products.filter((product) => product.category == "Electronics" && product.price < 5000 && product.instock)
// bestSelling.forEach((product) => {
//     console.log (`${product.name}-${product.category}-${product.price} EGP-${product.rating} 
//     `)
// })
