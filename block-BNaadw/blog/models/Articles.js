import mongoose from "mongoose";
import slugify from "slugify";
const { Schema } = mongoose;


const articleSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    likes:{
    type:Number,
    default:0
  },


  dislikes:{
    type:Number,
    default:0
  },

    comments: [{type: Schema.Types.ObjectId, ref:"Comment", required:true}],

    author: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

articleSchema.pre("save", function(){
   if(!this.slug){
    this.slug = slugify(this.title, {lower: true})
   }
 
})



const Article = mongoose.model("Article", articleSchema);
export default Article;
