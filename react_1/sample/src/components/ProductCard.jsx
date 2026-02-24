import { useState,useEffect } from 'react'
import axios from 'axios'

const URL = 'http://127.0.0.1:8000/api/'

const products = ({product,onPurchase}) =>{
    console.log(product,'on purchase:')

    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');


    const handleBuy = async () => {
        setIsProcessing(true);
        setError('');

        const uid = crypto.randomUUID();

        try {
            console.log('Processing purchase with UID:', uid);
            await axios.post(`${URL}orders/`, {
                product_id: product.id,
                quantity: 1,
                u_key: uid
            })

            onPurchase(product.id);


        } catch (err) {
            console.error('Error processing purchase:', err?.response?.data || err);
            setError(err?.response?.data[0]|| 'An error occurred while processing your purchase. Please try again.');

        } finally {
            setIsProcessing(false);
        };

        //out of stock case

        




    }

    return (
        <div className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={handleBuy} disabled={isProcessing}>
                {isProcessing ? 'Processing...' : 'Buy Now'}
            </button>
            {error && <p className="error">{error}</p>}
        </div>
    )

}

export default products;