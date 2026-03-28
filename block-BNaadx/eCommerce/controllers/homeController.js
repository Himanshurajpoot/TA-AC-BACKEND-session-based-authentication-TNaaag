export const getHomePage = async (req, res, next)=>{
    try{
     return res.render("home")
    }catch(err){
        next(err)
    }
}