import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [products, setProducts] = useState([]);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  // LOGIN PAGE
  if (page === "login") {
    return (
      <div className="container">
        <h1>{role.toUpperCase()} Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button
          onClick={() => {
            if (email && password) {
              setPage(role);
            } else {
              alert("Enter email & password");
            }
          }}
        >
          Login
        </button>

        <br /><br />
        <button onClick={() => setPage("home")}>Back</button>
      </div>
    );
  }

  // FARMER DASHBOARD
  if (page === "farmer") {
    return (
      <div className="container">
        <h1>Farmer Dashboard 🌱</h1>

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Product Price"
          value={productPrice}
          onChange={(e) => setProductPrice(e.target.value)}
        />
        <br /><br />

        <button
          onClick={() => {
            if (productName && productPrice) {
              setProducts([
                ...products,
                { name: productName, price: productPrice }
              ]);
              setProductName("");
              setProductPrice("");
            }
          }}
        >
          Add Product
        </button>

        <h3>My Products:</h3>

        {products.map((p, index) => (
          <p key={index}>
            {p.name} - ₹{p.price}
          </p>
        ))}

        <br />
        <button onClick={() => setPage("home")}>Logout</button>
      </div>
    );
  }

  // BUYER DASHBOARD
  if (page === "buyer") {
    return (
      <div className="container">
        <h1>Buyer Dashboard 🛒</h1>

        {products.length === 0 && <p>No products available</p>}

        {products.map((p, index) => (
          <div key={index}>
            <p>
              {p.name} - ₹{p.price}
            </p>
            <button onClick={() => alert("Order placed!")}>
              Buy
            </button>
            <br /><br />
          </div>
        ))}

        <button onClick={() => setPage("home")}>Logout</button>
      </div>
    );
  }

  // ADMIN DASHBOARD
  if (page === "admin") {
    return (
      <div className="container">
        <h1>Admin Dashboard 👨‍💼</h1>
        <p>Total Products: {products.length}</p>

        <button onClick={() => setPage("home")}>Logout</button>
      </div>
    );
  }

  // HOME PAGE
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Farm Product Platform</h1>

        <button
          onClick={() => {
            setRole("farmer");
            setPage("login");
          }}
        >
          Farmer Login
        </button>

        <br /><br />

        <button
          onClick={() => {
            setRole("buyer");
            setPage("login");
          }}
        >
          Buyer Login
        </button>

        <br /><br />

        <button
          onClick={() => {
            setRole("admin");
            setPage("login");
          }}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}

export default App;