import Product from "../models/Product.js"


export const getProductsList = async (req,res,next)=>{
    try{
      const products = await Product.find({}).sort({createdAt:-1})
     return res.render("products", {products})
    }catch(err){
        next(err)
    }
}

export const getProductRegisterPage = async(req,res, next)=>{
    try{
     return res.render("productRegister")
    }catch(err){
        next(err)
    }
}

export const productRegistered =async(req,res,next)=>{
    try{
        console.log(req.body)
      const {name , quantity, price} = req.body
      const existingProduct = await Product.findOne({name})
      if(existingProduct){
        req.flash("errors", "Product already exists")
       return res.redirect("/api/products/new")
      }
      
      const product = await Product.create({
          name,
          quantity,
          price
      })

      console.log("Product Created", product)

      req.flash("success", "Product Created Successful")
     return res.redirect("/api/products")

    }catch(err){
      next(err)
    }
}


// single product

export const singleProduct = async(req,res,next)=>{
    try{
      const id = req.params.id
      const product = await Product.findById(id)
      if(!product){
        req.flash("errors", "Product Not Found")
        return res.redirect("/api/products")
      }

     return res.render("singleProductPage",{product})
    }catch(err){
        next(err)
    }
}


// edit

export const editProduct =async(req,res,next)=>{
    try{
      const id = req.params.id
      const product = await Product.findById(id)
      if(!product){
        return res.status(404).send("Product not found");
      }

      return res.render("updateProduct", {product})
    }catch(err){
        next(err)
    }
}

// update

export const updateProduct = async(req,res,next)=>{
    try{
      const id = req.params.id
      const updatedata = await Product.findByIdAndUpdate(id, req.body,{new:true})
      return res.redirect("/api/products/"+id)
    }catch(err){
        next(err)
    }
}

export const deleteProduct = async(req,res,next)=>{
    try{
      const id = req.params.id
      const deletedproduct = await Product.findByIdAndDelete(id) 
      console.log("Deleted Product", deletedproduct)
      return res.redirect("/api/products")
    }catch(err){
        next(err)
    }
}