const mongoose = require('mongoose');

const loginSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    phoneNumber:{
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    otp:{
        type: String,
        trim: true,
        default: () => {
        return Math.round(Math.random() * 1e6)
          .toString()
          .padStart(6, "0");
      },
    },
    password:{
        type: String,
        trim: true,
        require: true
    },
     profilePicture: {
      secureUrl: {
        type: String,
        trim: true,
      },
      publicId: {
        type: String,
        trim: true,
      },
    },
})
    
const userModel = mongoose.model("loginInfo", loginSchema);

module.exports =userModel;





