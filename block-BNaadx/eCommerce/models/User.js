import mongoose from "mongoose";
import bcrypt from "bcrypt"


const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: { type: String, required: true },

  email: { 
    type: String, 
    unique: true, 
    required: true,
    lowercase: true
  },

  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }

}, { timestamps: true });


// ✅ Password hashing (NO next)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// ✅ Password comparison
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;

