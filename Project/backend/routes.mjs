import express from 'express'
import { login, signup } from './Controllers/UserController.mjs'
import uploads from './utils/media.mjs'
import { createProduct, deleteProduct, getAllProducts, GetById, updateProduct } from './Controllers/ProductController.mjs'
import { emailsending } from './Controllers/emailsending.mjs'

const myroutes = express.Router()
//  Authentication
myroutes.post("/signup", signup)
myroutes.post("/login",login)

//Product
myroutes.post("/addproduct", uploads.single("image"), createProduct)
myroutes.get("/products", getAllProducts)
myroutes.put("/updateproduct/:id", uploads.single("image"), updateProduct)
myroutes.delete("/deleteproduct/:id", deleteProduct)
myroutes.get("/getById/:id", GetById)
myroutes.post("/sendEmail", emailsending)



export default myroutes