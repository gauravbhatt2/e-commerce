import { useEffect, useMemo, useState } from 'react'
import './App.css'

const PRODUCTS = [
  { id: 1, name: 'Air Knit Sneakers', category: 'Footwear', price: 89, rating: 4.7, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Urban Leather Jacket', category: 'Fashion', price: 149, rating: 4.8, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Minimal Wrist Watch', category: 'Accessories', price: 119, rating: 4.5, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Noise Cancelling Headphones', category: 'Electronics', price: 199, rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Signature Perfume', category: 'Beauty', price: 69, rating: 4.6, image: 'https://images.unsplash.com/photo-1615634262417-0ef7f7e13f4f?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Compact Travel Backpack', category: 'Accessories', price: 84, rating: 4.4, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80' },
  { id: 7, name: 'Classic White Sneakers', category: 'Footwear', price: 79, rating: 4.5, image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80' },
  { id: 8, name: 'Wireless Earbuds Pro', category: 'Electronics', price: 139, rating: 4.7, image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80' },
  { id: 9, name: 'Aromatic Candle Set', category: 'Home', price: 41, rating: 4.3, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80' },
  { id: 10, name: 'Ergo Office Chair', category: 'Home', price: 189, rating: 4.8, image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80' },
  { id: 11, name: 'Leather Crossbody Bag', category: 'Accessories', price: 94, rating: 4.6, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80' },
  { id: 12, name: 'Ultra Soft Hoodie', category: 'Fashion', price: 72, rating: 4.5, image: 'https://images.unsplash.com/photo-1618354691212-2b18b0f8f5b2?auto=format&fit=crop&w=800&q=80' },
]

const ITEMS_PER_PAGE = 8

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(200)
  const [sortBy, setSortBy] = useState('featured')
  const [currentPage, setCurrentPage] = useState(1)
  const [wishlist, setWishlist] = useState([])
  const [cart, setCart] = useState({})
  const [activeView, setActiveView] = useState('products')

  const categories = useMemo(() => ['All', ...new Set(PRODUCTS.map((product) => product.category))], [])

  const filteredProducts = useMemo(() => {
    const searched = PRODUCTS.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter((product) => selectedCategory === 'All' || product.category === selectedCategory)
      .filter((product) => product.price <= maxPrice)

    if (sortBy === 'priceLowToHigh') return [...searched].sort((a, b) => a.price - b.price)
    if (sortBy === 'priceHighToLow') return [...searched].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') return [...searched].sort((a, b) => b.rating - a.rating)
    return searched
  }, [searchQuery, selectedCategory, maxPrice, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  const cartItemsCount = useMemo(() => Object.values(cart).reduce((total, qty) => total + qty, 0), [cart])
  const wishlistProducts = useMemo(() => PRODUCTS.filter((product) => wishlist.includes(product.id)), [wishlist])
  const cartProducts = useMemo(() => PRODUCTS.filter((product) => (cart[product.id] || 0) > 0), [cart])
  const cartTotal = useMemo(() => PRODUCTS.reduce((total, product) => total + (cart[product.id] || 0) * product.price, 0), [cart])

  const toggleWishlist = (productId) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const addToCart = (productId) => {
    setCart((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }))
  }

  const handleFilterChange = (updater) => {
    updater()
    setCurrentPage(1)
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setMaxPrice(200)
    setSortBy('featured')
    setCurrentPage(1)
  }

  const goToPage = (page) => setCurrentPage(Math.min(Math.max(1, page), totalPages))

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  return (
    <div className="store-wrapper">
      <header className="top-header">
        <div className="brand-block">
          <p className="brand-mark">LUXE MART</p>
          <p className="brand-copy">Premium everyday essentials</p>
        </div>
        <nav className="top-nav">
          <a href="#">New Arrivals</a>
          <a href="#">Best Sellers</a>
          <a href="#">Collections</a>
          <a href="#">Support</a>
        </nav>
        <div className="header-metrics">
          <span>Wishlist {wishlist.length}</span>
          <span>Cart {cartItemsCount}</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy-card">
          <p className="eyebrow">Global quality, local delivery</p>
          <h1>Shop like a premium global brand website</h1>
          <p className="hero-subtext">Explore high-quality products, smart filters, and an elegant buying flow designed for speed and trust.</p>
          <div className="hero-cta-row">
            <button type="button" className="ghost-btn" onClick={() => setActiveView('products')}>Shop now</button>
            <button type="button" className="hero-outline-btn" onClick={() => setActiveView('wishlist')}>View wishlist</button>
          </div>
        </div>
        <div className="hero-image-card">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80" alt="Modern premium fashion retail store" />
        </div>
      </section>

      <section className="stats-grid">
        <article><span>{PRODUCTS.length}</span><p>Curated Items</p></article>
        <article><span>{wishlist.length}</span><p>Wishlist</p></article>
        <article><span>{cartItemsCount}</span><p>Cart Items</p></article>
        <article><span>${cartTotal.toFixed(0)}</span><p>Cart Value</p></article>
      </section>

      <main>
        <nav className="view-nav">
          <button type="button" className={activeView === 'products' ? 'active' : ''} onClick={() => setActiveView('products')}>Products</button>
          <button type="button" className={activeView === 'wishlist' ? 'active' : ''} onClick={() => setActiveView('wishlist')}>Wishlist ({wishlist.length})</button>
          <button type="button" className={activeView === 'cart' ? 'active' : ''} onClick={() => setActiveView('cart')}>Cart ({cartItemsCount})</button>
        </nav>

        {activeView === 'products' ? (
          <>
            <section className="controls">
              <div className="search-group">
                <label htmlFor="search">Search products</label>
                <input id="search" type="text" value={searchQuery} onChange={(event) => handleFilterChange(() => setSearchQuery(event.target.value))} placeholder="Search by name..." />
              </div>
              <div className="inline-filters">
                <div>
                  <label htmlFor="category">Category</label>
                  <select id="category" value={selectedCategory} onChange={(event) => handleFilterChange(() => setSelectedCategory(event.target.value))}>
                    {categories.map((category) => (<option key={category} value={category}>{category}</option>))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sort">Sort By</label>
                  <select id="sort" value={sortBy} onChange={(event) => handleFilterChange(() => setSortBy(event.target.value))}>
                    <option value="featured">Featured</option>
                    <option value="priceLowToHigh">Price: Low to High</option>
                    <option value="priceHighToLow">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
              <div className="range-group">
                <label htmlFor="price">Price up to ${maxPrice}</label>
                <input id="price" type="range" min="20" max="200" step="1" value={maxPrice} onChange={(event) => handleFilterChange(() => setMaxPrice(Number(event.target.value)))} />
              </div>
              <button type="button" className="ghost-btn" onClick={resetFilters}>Reset filters</button>
            </section>

            <section className="products-grid">
              {paginatedProducts.length === 0 ? (
                <div className="empty-state"><p>No products match these filters.</p><button type="button" onClick={resetFilters}>Clear filters</button></div>
              ) : (
                paginatedProducts.map((product) => {
                  const isWished = wishlist.includes(product.id)
                  const quantity = cart[product.id] || 0
                  return (
                    <article key={product.id} className="product-card">
                      <div className="image-wrap"><img src={product.image} alt={product.name} loading="lazy" /></div>
                      <div className="card-content">
                        <p className="category-pill">{product.category}</p>
                        <h3>{product.name}</h3>
                        <p className="rating">Rating: {product.rating} / 5</p>
                        <div className="card-footer">
                          <strong>${product.price}</strong>
                          <div className="actions">
                            <button type="button" className={`icon-btn ${isWished ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={`${isWished ? 'Remove from' : 'Add to'} wishlist`}>{isWished ? '?' : '?'}</button>
                            <button type="button" className="primary-btn" onClick={() => addToCart(product.id)}>Add to cart {quantity > 0 ? `(${quantity})` : ''}</button>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })
              )}
            </section>

            <footer className="pagination-wrap">
              <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                  <button key={page} type="button" className={page === currentPage ? 'active' : ''} onClick={() => goToPage(page)}>{page}</button>
                ))}
              </div>
              <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
            </footer>
          </>
        ) : null}

        {activeView === 'wishlist' ? (
          <section className="list-panel">
            <h2>Your Wishlist</h2>
            {wishlistProducts.length === 0 ? <p className="empty-copy">No items in wishlist yet.</p> : (
              <ul>
                {wishlistProducts.map((product) => (
                  <li key={product.id}><span>{product.name}</span><strong>${product.price}</strong><button type="button" onClick={() => toggleWishlist(product.id)}>Remove</button></li>
                ))}
              </ul>
            )}
          </section>
        ) : null}

        {activeView === 'cart' ? (
          <section className="list-panel">
            <h2>Your Cart</h2>
            {cartProducts.length === 0 ? <p className="empty-copy">Your cart is empty.</p> : (
              <ul>
                {cartProducts.map((product) => (
                  <li key={product.id}><span>{product.name} x {cart[product.id]}</span><strong>${(product.price * cart[product.id]).toFixed(2)}</strong><button type="button" onClick={() => addToCart(product.id)}>+1</button></li>
                ))}
              </ul>
            )}
            <div className="cart-total-row"><p>Total</p><strong>${cartTotal.toFixed(2)}</strong></div>
          </section>
        ) : null}
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-brand">LUXE MART</p>
          <p>Built for premium online shopping experiences.</p>
        </div>
        <div className="footer-links">
          <a href="#">About</a><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a>
        </div>
      </footer>
    </div>
  )
}

export default App
