
type productTypei = {
    productName: string,
    imgUrl: string,
    category: string,
    price: string,
}

const ProductCard = ({ productName, imgUrl, category, price }: productTypei) => {
    return (
        <div className="max-h-fit overflow-hidden  p-8 flex gap-2 flex-col items-center rounded-xl hover:-translate-y-1 transition-all shadow-lg">
            <img src={`${imgUrl}`} alt={`${productName}`} className="size-52" />
            <h2 className="text-2xl line-clamp-1">{productName}</h2>

            <p className="text-sm text-gray-400">{category}</p>

            <p className="text-green-500 text-lg"> {price} ₹</p>
            <button className="px-8 cursor-pointer py-2 rounded-lg bg-blue-700 hover:bg-blue-500 text-white">Add to cart</button>
        </div>
    )
}

export default ProductCard