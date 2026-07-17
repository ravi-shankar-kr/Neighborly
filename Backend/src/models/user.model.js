import mongoose, { Types } from "mongoose";


const userSchema = new mongoose.Schema({
    userName:{
        type: String,
        required: [true, "userName is required"]
    },
    email:{
        type: String,
        unique: true,
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "password is required"]
    }
})

const userModel = mongoose.model("user", userSchema);
export default userModel;