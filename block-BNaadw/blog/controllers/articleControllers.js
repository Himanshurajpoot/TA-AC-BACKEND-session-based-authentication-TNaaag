import Article from "../models/Articles.js";
import Comment from "../models/Comment.js";
/* =========================
   GET ALL ARTICLES
========================= */

export const getArticles = async (req, res, next) => {
  try {
    const articles = await Article.find({}).sort({ createdAt: -1 });

    res.render("articles", {
      articles,
      user: req.session?.user
    });

  } catch (err) {
    next(err);
  }
};


/* =========================
   SHOW CREATE FORM
========================= */

export const getArticleForm = (req, res) => {
  res.render("articleForm", {
    user: req.session?.user
  });
};


/* =========================
   CREATE ARTICLE
========================= */

export const createArticle = async (req, res, next) => {
  try {
    await Article.create(req.body);

    res.redirect("/api/articles");

  } catch (err) {
    next(err);
  }
};


/* =========================
   SHOW EDIT FORM
========================= */

export const editArticle = async (req, res, next) => {
  try {

    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).send("Article not found");
    }

    res.render("updateArticle", {
      article,
      user: req.session?.user
    });

  } catch (err) {
    next(err);
  }
};


/* =========================
   UPDATE ARTICLE
========================= */

export const updateArticle = async (req, res, next) => {
  try {

   const article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.redirect("/api/articles/"+article.slug);

  } catch (err) {
    next(err);
  }
};


/* =========================
   DELETE ARTICLE
========================= */

export const deleteArticle = async (req, res, next) => {
  try {

    const deletedArticle = await Article.findByIdAndDelete(req.params.id);

    if (!deletedArticle) {
      return res.redirect("/api/articles");
    }

    await Comment.deleteMany({ article: deletedArticle._id });

    res.redirect("/api/articles");

  } catch (err) {
    next(err);
  }
};


/* =========================
   SINGLE ARTICLE PAGE
========================= */

export const singleArticle = async (req, res, next) => {
  try {

    const article = await Article.findOne({
      slug: req.params.slug
    }).populate("comments").exec();

    if (!article) {
      return res.status(404).send("Article not found");
    }

    res.render("singleArticle", {
      article,
      user: req.session?.user
    });

  } catch (err) {
    next(err);
  }
};


//for like

export const likeTheArticle = async (req,res,next)=>{
  try{
   const id = req.params.id;
   const likedArticle = await Article.findByIdAndUpdate(id,{$inc:{likes: +1}})
  return res.redirect("/api/articles/" + likedArticle.slug)

  }catch(err){
    next(err)
  }
}

// for dislike

export const dislikeTheArticle = async (req,res,next)=>{
  try{
   const id = req.params.id;
   const dislikedArticle = await Article.findByIdAndUpdate(id,{$inc:{dislikes: +1}})
  return res.redirect("/api/articles/" + dislikedArticle.slug)
  }catch(err){
    next(err)
  }
}


// for comment

export const createComment = async (req,res,next)=>{
  try{
    const id = req.params.id
    req.body.article=id
    const comment = await Comment.create(req.body)
    console.log(comment)
    const article = await Article.findByIdAndUpdate(id,{$push:{comments:comment.id}})
    console.log(article)
    res.redirect("/api/articles/"+article.slug)
  }catch(err){
    next(err)
  }
}