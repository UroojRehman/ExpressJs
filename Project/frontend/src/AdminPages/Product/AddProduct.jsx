import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router'

const AddProduct = () => {
  const navigate = useNavigate()
   const form = useForm()
      const { register, handleSubmit, control, formState: { errors } } = form
      const addProduct = async(data)=>{
        
        try {
          const formdata = new FormData();
          formdata.append("name",data.name)
          formdata.append("price",data.price)
          formdata.append("quantity",data.quantity)
          formdata.append("image",data.image[0])
        const result = await axios.post("http://localhost:3000/project/addproduct", formdata,
          {
            headers:{
              "Content-Type": "multipart/form-data"
            }
          }
        );
        alert(result.data.message)
        navigate("/getproduct")


       } catch (error) {
        console.log(error.message)
       }
      }
  return (
    <div className='container'>
      <div className="row">
        <h1 className='text-center mt-5'>Add Product</h1>
        <div className="col-6 offset-3 mt-5">
          <form action="" onSubmit={handleSubmit(addProduct)}>
            <input type="text" className='form-control' placeholder='Product Name..' {...register("name",{required: "Product name is required"})} /><br/>
            <input type="text" className='form-control' placeholder='Product Price..' {...register("price",{required: "Product price is required"})}/><br/>
            <input type="text" className='form-control' placeholder='Product Quantity..' {...register("quantity",{required: "Product Quantity is required"})}/><br/>
            <label htmlFor="">Product Image</label>
            <input type="file" className='form-control' {...register("image",{required: "Product Image is required"})}/><br/>
            <input type="submit" value="Add Product" className='btn btn-primary w-100' />
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddProduct
