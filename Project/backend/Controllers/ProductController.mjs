
import fs from 'fs'
import Product from '../Model/Product.mjs'
const getImageUrl = (req, filename) => {
    return `${req.protocol}://${req.get("host")}/uploads/${filename}`
}

// http://localhost:3000/project/addproduct

export const createProduct = async (req, res) => {
    try {
        const { name, price, quantity } = req.body
        if (!name || !price) {
            if (req.file) {
                await fs.unlink(path.join(__dirname, "../uploads", req.file.filename))
            }
            return res.status(400).json({ success: false, message: "Name and Price are required" })
        }
        const imageUrl = req.file ? getImageUrl(req, req.file.filename) : null
        const newProduct = await Product.create({
            name: name,
            price: price,
            quantity: quantity,
            image: imageUrl
        })
        return res.status(200).json({ success: true, message: "Product Added Successfully..." , newProduct });
    }
    catch (error) {
        res.send({ Error: error.message })
    }
}

// http://localhost:3000/project/products

export const getAllProducts = async (req,res) => {
    try {
        const products = await Product.find()
        if (!products) {
            res.send({ message: "No Product Found" })
        } else {
            res.send({ success: true, data: products })

        }

    } catch (error) {
        console.log(error.message)
    }
}
//GetById

export const GetById = async(req,res)=>{
    try {
        const {id} = req.params
        const singleProduct = await Product.findById(id)
        if(singleProduct){
        res.status(200).json({success: true, data: singleProduct})
        }else{
            res.status(404).json({success: false, message: "No data Found"})
        }
    } catch (error) {
        res.send({message: error.message})
    }
}


// Update

// http://localhost:3000/project/updateproduct/:id

export const updateProduct = async(req,res)=>{
    try {
        const {id} = req.params
        const {name, price, quantity} = req.body
        const existingProduct = await Product.findById(id)
        if(!existingProduct){
            return res.status(404).json({success:false, message: "Product not found"});
        }
            let image = existingProduct.image;
            if(req.file){
                image = getImageUrl(req,req.file.filename)

                if(existingProduct.image){
                    const oldImageName = existingProduct.image.split("/").pop();
                    const oldImagePath = `./uploads/${oldImageName}`;

                    if(fs.existsSync(oldImagePath)){
                        fs.unlinkSync(oldImagePath)
                    }
            }
        
        
    }
const updatedProduct = await Product.findByIdAndUpdate(id,{
    name: name,
    price: price,
    quantity: quantity,
    image: image
},
{new:true}

);
return res.status(200).json({success:true, message: "Product Updated Successfully"})
}catch (error) {
        res.send({ErrorMessage: error.message})
    }
}

// http://localhost:3000/project/deleteProduct/:id
export const deleteProduct = async(req,res)=>{
    try {
        const {id} = req.params
        const existingProduct = await Product.findByIdAndDelete(id)
        if(!existingProduct){
            return res.status(404).json({success:false, message: "Product not found"});
        }
            let image = existingProduct.image;
            if(req.file){
                image = getImageUrl(req,req.file.filename)

                if(existingProduct.image){
                    const oldImageName = existingProduct.image.split("/").pop();
                    const oldImagePath = `./uploads/${oldImageName}`;

                    if(fs.existsSync(oldImagePath)){
                        fs.unlinkSync(oldImagePath)
                    }
            }
        
        
    }
    return res.send({message: "Product Deleted Successfully"})
    } catch (error) {
                res.send({ErrorMessage: error.message})

    }
}