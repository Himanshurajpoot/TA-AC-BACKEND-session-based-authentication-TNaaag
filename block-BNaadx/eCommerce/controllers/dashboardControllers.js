export const getDashboardPage = async (req, res, next)=>{
    try{
      return res.render("dashboard")
    }catch(err){
        next(err)
    }
}