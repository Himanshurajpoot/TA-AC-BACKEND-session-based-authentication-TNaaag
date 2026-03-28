import Cart from "../models/AddCart.js"



export const listCarts = async(req,res,next)=>{
    try{
       const userId = req.session.user.id
       const cart = await Cart.findOne({user:userId}).populate("items.product")
      return res.render("cartList",{cart:cart?cart.items:[]})

    }catch(err){
        next(err)
    }
}

export const addToCart = async(req, res,next)=>{
    try{
     const userId = req.session.user.id
     const productId = req.params.id

    const cart = await Cart.findOne({user: userId})
     if(!cart){
        await Cart.create({
            user:userId,
            items:[]
        })
     }

     const existingItem = cart.items.find(
       item=> item.product.toString()===productId
     )

     if(existingItem){
        existingItem.quantity+=1
     }else{
        cart.items.push({product:productId})
     }

     await cart.save()
    return res.redirect("/api/carts")
       
    }catch(err){
        next(err)
    }
}