import React, { useState,useEffect } from "react";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState(()=> {
    const savedProducts = localStorage.getItem("products");

  return savedProducts
    ? JSON.parse(savedProducts)
    :
    
    
    
    [
     {
      id: 1,
      name: "Laptop",
      price: 55000,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      name: "Smart Phone",
      price: 25000,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 5000,
      image: "https://via.placeholder.com/200",
    },
  ]});
  const[showform,setShowform] = useState(false);
  const[name,setName] = useState("");
  const[price,setPrice] = useState("");
  const[category,setCategory] = useState("");
  
  const addProduct = () => {
    if (!name || !price || !category) {
      alert("Please fill all fields");
      
      return;
    };

    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price),
      category: category,
    };
    setProducts([...products, newProduct]);
    alert("Product Added Successfully!");
    setName("");
    setPrice("");
    setCategory("");
    setShowform(false);
  };
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);
  const deleteProduct = (id) => {
    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
    alert("Product Deleted Successfully!");
  }


  return (
    <div className="products">

      <div className="products-header">
        <h1>Products</h1>
        <button className="add-btn" onClick={() => setShowform(true)}>
          + Add Product
        </button>
      </div>

      {showform && (
        <div className="product-form">
          <h2>Add Product</h2>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <button onClick={addProduct}>Add Product</button>
        </div>
      )}
      
      <div className="product-list">

        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <h2>{product.name}</h2>

            <p>Price: ₹{product.price}</p>

            <p>Category: {product.category}</p>
            <button onClick={()=>deleteProduct(product.id)}>delete</button>

          </div>
        ))}

     

     </div>
    </div>
  );
}

export default Products;