const userModel = require('../model/user');
require('dotenv').config
const fs = require('fs')
const cloudinary = require('../middleware/cloudinary')
const bcrypt = require('bcrypt')

exports.createUser = async(req, res)=>{
    try{
        const{name, email, phoneNumber, password} = req.body
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt)

         const user =await  userModel.create({
        name,
        email,
        phoneNumber,
        password: hashPassword
       })


      res.status(201).json({
        message:"user Created",
        data:user
       })

    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
}

exports.updateUser = async(req, res)=>{
    try {
        const files = req.file;
        console.log(files)
        const filePath = files['path']

        const uploadToCloudinary = await cloudinary.uploader.upload(filePath);
        const extractSecureurl = {secureUrl:uploadToCloudinary.secure_url, publicId: uploadToCloudinary.public_id}
        console.log(`hello: `, extractSecureurl)
        fs.unlinkSync(filePath)


        const {id}= req.params
        // console.log('ID:',id);
        // const user = await userModel.findById(id);
        // console.log('user:',user);
        
        const updateUser = await userModel.findByIdAndUpdate(id, {
            profilePicture: extractSecureurl
          },
        {
        new: true
        })
        res.status(200).json({
            message: "profile updated successfully",
            data: updateUser
        })
    } catch (error) {
        res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
    }
}