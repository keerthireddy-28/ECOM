import React, { useEffect, useState } from 'react'
import API from './services/api'
import ProductForm from './components/ProductForm'
import ProductList from "./components/ProductList"
const App = () => {
    const [products, setProducts] = useState([])

    const fetchProducts = async () => {
        const res = await API.get('/');
        setProducts(res.data);
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    const addProducts = async (data) => {
        await API.post('/', data);
        fetchProducts();
    };

    const deleteProduct = async (id) => {
        await API.delete(`/${id}`);
        fetchProducts();
    };
  return (
    <div>
        <h1>ECOM</h1>
        <ProductForm addProducts = {addProducts} />
        <ProductList products = {products} 
        deleteProduct = {deleteProduct}/>
    </div>
  )
}

export default App