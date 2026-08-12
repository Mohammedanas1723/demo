import "./Products.css";

function Products() {
  return (
    <div className="products">

      <div className="products-header">
        <h1>Products</h1>
        <button className="add-btn">+ Add Product</button>
      </div>

      <div className="product-grid">

        <div className="product-card">
          <img
            src="https://via.placeholder.com/200"
            alt="Laptop"
          />
          <h3>Laptop</h3>
          <p>₹55,000</p>
          <button>View Details</button>
        </div>

        <div className="product-card">
          <img
            src="https://via.placeholder.com/200"
            alt="Phone"
          />
          <h3>Smart Phone</h3>
          <p>₹25,000</p>
          <button>View Details</button>
        </div>

        <div className="product-card">
          <img
            src="https://via.placeholder.com/200"
            alt="Headphones"
          />
          <h3>Headphones</h3>
          <p>₹2,500</p>
          <button>View Details</button>
        </div>

        <div className="product-card">
          <img
            src="https://via.placeholder.com/200"
            alt="Smart Watch"
          />
          <h3>Smart Watch</h3>
          <p>₹5,000</p>
          <button>View Details</button>
        </div>

      </div>

    </div>
  );
}

export default Products;