import React, { useState, useEffect } from 'react'
import axios from "axios";

function AmazonStore() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/products/")
            .then((res) => setProducts(res.data))
            .catch((err) => console.log(err));
    }, []);
    return (
        <div style={{ display: 'flex', objectFit: 'contain', width: '200px', gap: '20px', height: '200px' }} >
            {products.map((product) => (
                <div key={product.id} className="product-card">
                    <img
                        /* We check if product.image exists before using startsWith */
                        src={product.image ?
                            (product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`) : 'https://via.placeholder.com/150'}
                        alt={product.name}
                        style={{ width: "200px", height: "200px", objectFit: "contain" }}
                    />
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                    <button className="add-to-cart-btn">Add to Cart</button>
                </div>
            ))}
        </div>
    );
}

export default AmazonStore;