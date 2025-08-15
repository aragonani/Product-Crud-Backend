const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Product = require('./models/product.models.js');
const productRoute = require('./routes/product.route.js');

//Middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//routes
app.use('/api/products', productRoute);


app.get('/',(req,res)=>{
    res.send("Hello from Node API server");
});


//Delete the Product

app.delete('/api/products/:id', async (req, res) => {

    try{
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        
        if(!product){
            return res.status(404).json({message: "Product Not found"});
        }

        res.status(200).json({message: "Product Deleted Successfully"});
    }
    catch (error){
        res.status(500).json({message: error.message});
    }
})

mongoose.connect("mongodb+srv://test:test123@cluster0.tajloye.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(() =>{
    console.log("Connected to database");
})
.catch((err) =>{
    console.log("Not connected",err)
})

app.listen(3000, ()=>{
    console.log("Port is running on 3000")
});