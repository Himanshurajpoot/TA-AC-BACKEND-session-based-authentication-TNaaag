import express from "express";
import { isAuthenticated } from "../middleware/auth.js";
import {
  getArticleForm,
  getArticles,
  createArticle,
  editArticle,
  updateArticle,
  deleteArticle,
  singleArticle,
  likeTheArticle,
  dislikeTheArticle,
  createComment
} from "../controllers/articleControllers.js";
const router = express.Router();

router.get("/", isAuthenticated, getArticles);
router.get("/new", isAuthenticated, getArticleForm);
router.post("/", isAuthenticated, createArticle);
router.get("/:id/edit", isAuthenticated, editArticle);
router.post("/:id", isAuthenticated, updateArticle);
router.get("/:id/delete", isAuthenticated, deleteArticle);
router.get("/:slug", isAuthenticated, singleArticle);
router.get("/:id/like", isAuthenticated, likeTheArticle);
router.get("/:id/dislike", isAuthenticated, dislikeTheArticle);
router.post("/:id/comments", isAuthenticated, createComment)
export default router;
