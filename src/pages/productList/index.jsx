import { useContext } from "react"
import { ShoppingCartContext } from "../../context"
import ProductTile from "../../components/productTile";   // ✅ make sure this exists

export default function ProductListPage() {

    const { listofProducts, loading } = useContext(ShoppingCartContext);

    console.log(listofProducts);

    if(loading) return <h1>Loading Data ! Please Wait</h1>
    
    return (
        <section className="py-12 bg-white sm:py-16 lg:py-20">
            <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                <div className="max-w-md mx-auto text-center">
                     <h2 className="text-3xl font-extrabold text-gray-950 sm:text-4xl">Our Featured Products</h2>
                </div>
                <div className="grid grid-cols-2 gap-5 mt-10 lg:mt-16 lg:gap-8 lg:grid-cols-4">
                    {
                        listofProducts && listofProducts.length > 0 ?
                        listofProducts.map((singleproductTile) => <ProductTile key={singleproductTile?.id} singleproductTile={singleproductTile}/>) :
                        <h3>No Products Found</h3>
                    }
                </div>
            </div>
        </section>
    )
}
