import { useState,useEffect } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard'
import AddProductForm from './AddProductForm'



const URL = 'http://127.0.0.1:8000/api/'

const Dashboard = () =>{
    const [products,setProducts] = useState([])
    useEffect(()=>{
        const getProducts = async () =>{
            try{
                const response = await axios.get(`${URL}products`)
                setProducts(response.data)

            }catch(err){
                console.error('Error fetching products:', err?.response?.data || err);
            }
            
        }
        getProducts()
    },[])


    const handlePurchase = (productId) =>{
        setProducts(currentProducts => currentProducts.map(p => p.id === productId ? {...p, stock_count: p.stock_count - 1} : p))
    }


    return (
        <div className="dashboard">
            <h1>Product Dashboard</h1>

            {/* <AddProductForm onProductAdded={product => setProducts([...products, product])} /> */}

            <div className="product-list">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} onPurchase={handlePurchase} />
                ))}
            </div>
        </div>
    )
}

export default Dashboard;
