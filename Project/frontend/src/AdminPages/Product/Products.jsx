import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const getproducts = async () => {
        try {
            const result = await axios.get("http://localhost:3000/project/products")
            console.log(result.data)
            setProducts(result.data.data)
            setLoading(false)
            alert(result.data.message)

        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

  
    useEffect(() => {
        getproducts()
    }, [])

      const deleteProduct = async (id) => {
        try {
            const result = await axios.delete(`http://localhost:3000/project/deleteProduct/${id}`)
            alert(result.data.message)
            Navigate("/getproduct")
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div>
            <div className="container">
                <div className="row mt-5">
                    <h1 className='text-center'>Our Products</h1>
                    <div className="col-8 offset-2">
                        {loading ? (<h2>Loading....</h2>) : (
                            <table className='table table-bordered'>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Product Price</th>
                                    <th>Product Quantity</th>
                                    <th>Product Image</th>
                                    <th>Actions</th>
                                </tr>
                                {products.map((p) => (
                                    <tr key={p._id}>
                                        <td>{p.name}</td>
                                        <td>{p.price}</td>
                                        <td>{p.quantity}</td>
                                        <td>
                                            {p.image ? (<img src={p.image} alt="" width={50} height={50} />) : (<b style={{ "color": "red" }}>Image Not Found</b>)}
                                        </td>
                                        <td>
                                            <button className='btn btn-warning'>Edit</button>
                                            <button className='btn btn-danger' onClick={()=>{deleteProduct(p._id)}}>Delete</button>
                                        </td>
                                    </tr>
                                ))}

                            </table>
                        )}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Products
