import ProductCard from "./components/product-card/ProductCard"

const App = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1999",
      category: "Electronics",
      image: "https://avstore.in/cdn/shop/files/1.AVStore-Sonos-Ace-Front-Angled-View-Hero-Black.jpg?v=1725620870",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2999",
      category: "Gadgets",
      image: "https://ddfndelma2gpn.cloudfront.net/color/1591/oraimo_watch_5_black_1.webp",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2499",
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];
  return (
    <div className="flex  justify-center items-center gap-12 p-8 flex-col">
      <div className="heading">
        <h1 className="text-4xl font-bold underline">
          Our Products
        </h1>
      </div>
      <div className="product-container grid lg:grid-cols-4 sm:grid-cols-2  grid-cols-1 gap-6">
        {
          products.map(product => <ProductCard category={product.category} price={product.price} imgUrl={product.image} productName={product.name} key={product.name} />)
        }
      </div>
    </div>
  )
}

export default App