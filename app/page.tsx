import React from "react";

export const metadata = {
  title: "Appscrip Product Listing",
  description: "Browse best products at affordable prices",
};

async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Product Listing</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px"
      }}>
        {products.map((product: any) => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            padding: "10px",
            textAlign: "center"
          }}>
            <img src={product.image} alt={product.title} style={{ height: "150px" }} />
            <h2 style={{ fontSize: "14px" }}>{product.title}</h2>
            <p>₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}