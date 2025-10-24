import React from "react";
import ProductList from "./components/ProductList";
import PostList from "./components/PostList";
import "./App.css";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <h1>React Product Filter App</h1>
        <ProductList />
        <hr />
        <PostList />
      </div>
    </BrowserRouter>
  );
}

export default App;
