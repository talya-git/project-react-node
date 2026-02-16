
const Products = require("./modules/ProductsModule")
const fillProduct=async()=>{
   
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i1.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i2.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i3.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i4.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i5.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i2.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i2.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i2.png" })
    await Products.create({ name:"juhh", price:7, description:"lll", category:"מטבחים",imageUrl:"http://localhost:5000/ab/i2.png" })
   
}
module.exports =fillProduct