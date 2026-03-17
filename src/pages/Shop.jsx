import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, Search } from "lucide-react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Shop.css";

const allCategories = ["All", ...new Set(products.map((p) => p.category))];
const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under \u20B92,000", min: 0, max: 2000 },
  { label: "\u20B92,000 \u2013 \u20B95,000", min: 2000, max: 5000 },
  { label: "Over \u20B95,000", min: 5000, max: Infinity },
];
const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Highest Rated", value: "rating" },
  { label: "Newest", value: "newest" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const initialQ = searchParams.get("q") || "";
  const [category, setCategory] = useState(initialCat);
  const [priceRange, setPriceRange] = useState(0);
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(initialQ);
  const [mobileFilters, setMobileFilters] = useState(false);

  // Sync search box when URL `q` param changes (e.g. from navbar search)
  useEffect(() => {
    const q = searchParams.get("q") || "";
    setSearch(q);
  }, [searchParams]);

  // Sync category when URL param changes
  useEffect(() => {
    const cat = searchParams.get("category") || "All";
    setCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== "All") result = result.filter((p) => p.category === category);
    const range = priceRanges[priceRange];
    result = result.filter((p) => p.price >= range.min && p.price < range.max);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.colors && p.colors.some((c) => c.toLowerCase().includes(q)))
      );
    }
    switch (sort) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "newest": result.sort((a, b) => b.id - a.id); break;
    }
    return result;
  }, [category, priceRange, sort, search]);

  const handleCategory = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") { next.delete("category"); } else { next.set("category", cat); }
    setSearchParams(next);
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) { next.set("q", val); } else { next.delete("q"); }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="shop">
      <div className="shop__hero">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1>The Collection</h1>
          <p>Handcrafted fashion & accessories from India's finest artisans</p>
        </motion.div>
      </div>
      <div className="shop__inner">
        <aside className={`shop__sidebar ${mobileFilters ? "shop__sidebar--open" : ""}`}>
          <div className="shop__sidebar-header">
            <h3><SlidersHorizontal size={18} /> Filters</h3>
            <button className="shop__sidebar-close" onClick={() => setMobileFilters(false)}><X size={18} /></button>
          </div>
          <div className="shop__search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            {search && (
              <button className="shop__search-clear" onClick={() => handleSearchChange("")} aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </div>
          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-group__options">
              {allCategories.map((cat) => (
                <button key={cat} className={`filter-chip ${category === cat ? "filter-chip--active" : ""}`} onClick={() => handleCategory(cat)}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="filter-group__options">
              {priceRanges.map((range, i) => (
                <button key={range.label} className={`filter-chip ${priceRange === i ? "filter-chip--active" : ""}`} onClick={() => setPriceRange(i)}>
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <main className="shop__main">
          <div className="shop__toolbar">
            <button className="shop__filter-toggle" onClick={() => setMobileFilters(true)}>
              <SlidersHorizontal size={16} /> Filters
            </button>
            <span className="shop__result-count">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {search && <span className="shop__result-query"> for "{search}"</span>}
            </span>
            <div className="shop__sort">
              <span>Sort by:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {sortOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
              <ChevronDown size={14} className="shop__sort-icon" />
            </div>
          </div>
          {filtered.length > 0 ? (
            <div className="product-grid product-grid--3">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          ) : (
            <div className="shop__empty">
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query.</p>
              <button className="shop__empty-reset" onClick={() => { handleSearchChange(""); handleCategory("All"); setPriceRange(0); }}>
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
