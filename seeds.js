const mongoose = require("mongoose");
const Product = require("./modals/product")

async function main() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/farmStand', {
            serverSelectionTimeoutMS: 5000
        });

        console.log("connection open");

    } catch (error) {
        console.log("Oh No Error!!!");
        console.log(error.message);
    }
}

main();

const seedProducts = [
    {
        name:"Fairy Eggplant",
        price:1.00,
        category : "vegetable"
    },
    {
        name:"Organic Goddess Melon",
        price:4.99,
        category : "fruit"
    },
     {
        name:"Organic Mini Seedless watermelon",
        price:3.99,
        category : "fruit"
    },
     {
        name:"Organic Celery",
        price:1.50,
        category : "vegetable"
    },
     {
        name:"Chocolate Whole Milk",
        price:2.69,
        category : "dairy"
    }
]
Product.insertMany(seedProducts)
.then(data => {
    console.log(data);    
}).catch(err => {
    console.log(err);    
})


// const p = new Product({
//     name: "Rubu Grapefruit",
//     price : 1.99,
//     category: "fruit"
// })

// p.save().then(data => {
//     console.log(data);    
// }).catch(err => {
//     console.log(err);    
// })