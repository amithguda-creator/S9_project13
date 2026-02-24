import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get('https://dummyjson.com/products')
      .then(res => {
        const filteredProducts = res.data.products.filter(
          (prod) => prod.price >= 10
        )
        setProducts(filteredProducts)
      })
      .catch(error => {
        console.error('Error fetching products:', error)
      })
  }, [])

  const openImage = (url) => {
    window.open(url, '_blank')
  }

  return (
    <>
      <table border="2">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Price </th>
            <th>Rating</th>
            <th>Return Policy</th>
            <th>Shipping Info</th>
            <th>Image</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>{prod.brand}</td>
              <td>{prod.category}</td>
              <td>{prod.price}</td>
              <td>{prod.rating}</td>
              <td>{prod.returnPolicy || "7 Days Return"}</td>
              <td>{prod.shippingInformation || "Free Shipping"}</td>
              <td>
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  width="50"
                  style={{ cursor: "pointer" }}
                  onClick={() => openImage(prod.thumbnail)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App