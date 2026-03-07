import express from "express"
import { isAuthenticated } from "../middleware/auth.js"

import { editComment, updatedComment, deleteComment,likeComment,dislikeComment} from "../controllers/commentControllers.js"

const router = express.Router()

router.get("/:id/edit",isAuthenticated, editComment)
router.post("/:id", updatedComment)
router.get("/:id/delete",deleteComment)
router.get("/:id/like",likeComment)
router.get("/:id/dislike",dislikeComment)

export default router