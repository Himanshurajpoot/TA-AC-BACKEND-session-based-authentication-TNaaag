import mongoose from "mongoose";

const  Schema  = mongoose.Schema;

const commentSchema = new Schema({
  text: {
    type: String,
    required: true,
    trim: true
  },

  author: {
    type: String,
  },

  likes:{
    type:Number,
    default:0
  },
  dislikes:{
    type:Number,
    default:0
  },

  article: {
    type: Schema.Types.ObjectId,
    ref: "Article",
    required: true
  },

 
},{timestamps:true});

export default mongoose.model("Comment", commentSchema);
