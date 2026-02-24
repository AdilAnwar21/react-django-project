import {useState,useEffect} from 'react'
import axios from 'axios'


const URL = 'http://127.0.0.1:8000/api/'


const AddProductForm = ({onProductAdded}) =>{
    const [name,setName] = useState('')
    const [price,setPrice] = useState('')
    const [stockCount,setStockCount] = useState('')
    const [description,setDescription] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try{
            await axios.post(`${URL}products/add`,{
                name: name,
                price: parseFloat(price),
                stock_count: parseInt(stockCount),
                description: description
            })
            setIsSubmitting(false);
        } catch (err) {
            setError(err?.response?.data[0] || 'Failed to add product');
            setIsSubmitting(false);
        }

    }


    return(
        <form onSubmit={handleSubmit} className="add-product-form">
            <div className="mb-3">
                <input type="text" placeholder='Product Name'
                     
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <input type="text" placeholder='Product Description'
                     
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="form-control"
                />
            </div>
            <div className="mb-3">
                <input 
                    type="number" 
                    placeholder='Price' 
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="form-control"
                />
            </div>
            <div className="mb-3">
                <input 
                    type="number" 
                    placeholder='Stock Count' 
                    value={stockCount}
                    onChange={e => setStockCount(e.target.value)}
                    className="form-control"
                />
            </div>


            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Adding...' : 'Add Product'}
            </button>
            {error && <p className="error">{error}</p>}
            
        </form>
    )
}

export default AddProductForm;