import Comment from "../models/Comment.js";
import Article from "../models/Articles.js";

export const editComment = async (req, res, next) => {
  try {
    const id = req.params.id;
    const comment = await Comment.findById(id);
    return res.render("updateComments", { comment, user: req.session?.user });
  } catch (err) {
    next(err);
  }
};

export const updatedComment = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedComment = await Comment.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    const article = await Article.findById(updatedComment.article);
    return res.redirect("/api/articles/" + article.slug);
  } catch (err) {
    next(err);
  }
};

export const deleteComment = async (req,res,next)=>{
  try{

    const id = req.params.id

    const deletedComment = await Comment.findByIdAndDelete(id)

    const article = await Article.findByIdAndUpdate(
      deletedComment.article,
      { $pull:{ comments: deletedComment._id } },
      { new:true }
    )

    res.redirect("/api/articles/" + article.slug)

  }catch(err){
    next(err)
  }
}

export const likeComment = async(req,res,next)=>{
    try{
     const id = req.params.id
     const likeComment = await Comment.findByIdAndUpdate(id,{$inc:{likes:+1}})
     const article = await Article.findById(likeComment.article)
     return res.redirect("/api/articles/" + article.slug);
    }catch(err){
        next(err)
    }
}

export const dislikeComment = async(req,res,next)=>{
    try{
     const id = req.params.id
     const dislikeComment = await Comment.findByIdAndUpdate(id,{$inc:{dislikes:+1}})
     const article = await Article.findById(dislikeComment.article)
     return res.redirect("/api/articles/" + article.slug);
    }catch(err){
        next(err)
    }
}