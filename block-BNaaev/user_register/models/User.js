import mongoose from "mongoose";
import bcript from "bcrypt"
const schema = mongoose.Schema


const userSchema = new schema({
      name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true   // unique email
    },
    password: {
        type: String,
        required: true
    },
     age: Number,
     phone: Number
},{timestamps:true})

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return;
    this.password = await bcript.hash(this.password, 10)
})

const User = mongoose.model("User", userSchema)

export default User