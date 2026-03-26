const routes = require('express').Router()

const { createUser, updateUser} = require('../controller/pickerController')
const {upload} = require('../middleware/multer')

routes.post('/User', createUser)
routes.put('/user/:id',upload.single('profilePicture'), updateUser)

module.exports = routes