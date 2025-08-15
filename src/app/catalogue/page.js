"use client";

import React, { useState, useEffect } from "react";
import { products } from "@/lib/products";
import ViewProducts from "./view-products";

// Sample data
const categories = [
  "All",
  "Flowers",
  "Jewelry",
  "Personalized Gifts",
  "Festive Items",
  "Corporate Gifts",
];

const sortOptions = [
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Popularity", value: "popularity" },
  { label: "Newest", value: "newest" },
];

function sortProducts(list, sortBy) {
  const sorted = [...list];
  switch (sortBy) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "popularity":
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    case "newest":
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    default:
      break;
  }
  return sorted;
}

export default function CataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
    // Set initial width on mount
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 800;
  const isSmallMobile = windowWidth < 600;

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const sortedProducts = sortProducts(filteredProducts, sortBy);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        minHeight: "100vh",
        // background: "#fafbfc", // Remove to use theme background
        // fontFamily: "Segoe UI, sans-serif", // Remove to use theme font
      }}
    >
      {/* Sidebar Filter */}
      {!isMobile && (
        <aside
          style={{
            minWidth: 220,
            background: "#fff",
            padding: "2rem 1rem",
            borderRight: "1px solid #eee",
            position: "sticky",
            top: 0,
            alignSelf: "flex-start",
            height: "100vh",
            overflowY: "auto",
            zIndex: 10,
          }}
        >
          <h3 style={{ marginBottom: "1.5rem", color: "#333" }}>Categories</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {categories.map((cat) => (
              <li key={cat} style={{ marginBottom: 16 }}>
                <button
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    background: selectedCategory === cat ? "#f5f5f5" : "none",
                    border: "none",
                    color: "#222",
                    fontWeight: selectedCategory === cat ? "bold" : "normal",
                    fontSize: 16,
                    cursor: "pointer",
                    padding: "6px 12px",
                    borderRadius: 6,
                    width: "100%",
                    textAlign: "left",
                    transition: "background 0.2s",
                  }}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          padding: isMobile ? "1rem 2vw" : "2rem 2vw",
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Sticky wrapper for mobile category and sort bars */}
        {isMobile && (
          <div
            style={{
              position: "sticky",
              top: 0,
              zIndex: 30,
              background: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 12,
                marginBottom: 0,
                overflowX: "auto",
                padding: "8px 0 8px 0",
                background: "#fff",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    background: selectedCategory === cat ? "#f5f5f5" : "#fff",
                    border: "1px solid #eee",
                    color: "#222",
                    fontWeight: selectedCategory === cat ? "bold" : "normal",
                    fontSize: 15,
                    cursor: "pointer",
                    padding: "6px 14px",
                    borderRadius: 20,
                    whiteSpace: "nowrap",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                marginBottom: 16,
                gap: 12,
                background: "#fff",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <label htmlFor="sort" style={{ color: "#666", fontSize: 15 }}>
                Sort by:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "1px solid #ddd",
                  fontSize: 15,
                  background: "#fff",
                }}
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Sorting for desktop */}
        {!isMobile && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              marginBottom: 24,
              gap: 12,
              position: "sticky",
              top: 0,
              background: "#fff",
              zIndex: 15,
              paddingTop: 8,
              paddingBottom: 8,
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <label htmlFor="sort" style={{ color: "#666", fontSize: 15 }}>
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: "1px solid #ddd",
                fontSize: 15,
                background: "#fff",
              }}
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Product Grid */}
        <ViewProducts products={sortedProducts} />
        {sortedProducts.length === 0 && (
          <div style={{ textAlign: "center", color: "#888", marginTop: 60 }}>
            No products found in this category.
          </div>
        )}
      </main>
    </div>
  );
}
          
        