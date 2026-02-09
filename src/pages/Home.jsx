// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import slides from "../component/slides.json"
// import productsData from "../component/productsData.json";

// const Home = () => {
//     const [index, setIndex] = useState(0);
//     const [search, setSearch] = useState("");


//     useEffect(() => {
//         const timer = setInterval(() => {
//             setIndex((prev) => (prev + 1) % slides.length);
//         }, 4000);
//         return () => clearInterval(timer);
//     }, []);

//     const filteredProducts = productsData.filter((product) =>
//         product.name.toLowerCase().includes(search.toLowerCase())
//     );

//     return (
//         <div className="w-full">


//             <section className="relative h-[75vh] overflow-hidden">
//                 <div
//                     className="flex h-full transition-transform duration-700"
//                     style={{ transform: `translateX(-${index * 100}%)` }}
//                 >
//                     {slides.map((slide, i) => (
//                         <div key={i} className="min-w-full relative">
//                             <img
//                                 src={slide.image}
//                                 alt="slide"
//                                 className="w-full h-full object-cover"
//                             />
//                             <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
//                                 <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
//                                     {slide.title}
//                                 </h1>
//                                 <p className="text-gray-200 text-lg md:text-xl mb-8">
//                                     {slide.subtitle}
//                                 </p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </section>


//             <section className="py-20 bg-gray-50">
//                 <div className="max-w-7xl mx-auto px-4">
//                     <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
//                         🔥 Trending Products
//                     </h2>

//                     {filteredProducts.length === 0 ? (
//                         <p className="text-center text-gray-500">
//                             No products found
//                         </p>
//                     ) : (
//                         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//                             {filteredProducts.map((product) => (
//                                 <div
//                                     key={product.id}
//                                     className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition overflow-hidden group"
//                                 >
//                                     <div className="h-56 overflow-hidden">
//                                         <img
//                                             src={product.image}
//                                             alt={product.name}
//                                             className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
//                                         />
//                                     </div>

//                                     <div className="p-4 text-center">
//                                         <h3 className="text-lg font-semibold text-gray-800">
//                                             {product.name}
//                                         </h3>
//                                         <p className="text-purple-600 font-bold text-xl mt-2">
//                                             ₹{product.price}
//                                         </p>

//                                         <Link
//                                             to="/products"
//                                             className="block mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
//                                         >
//                                             View Product
//                                         </Link>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     <div className="text-center mt-14">
//                         <Link
//                             to="/products"
//                             className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-black transition"
//                         >
//                             View All Products →
//                         </Link>
//                     </div>
//                 </div>
//             </section>


//             <footer className="bg-gray-900 text-gray-300 pt-12">
//                 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 pb-10">
//                     <div>
//                         <h3 className="text-white text-2xl font-bold mb-3">
//                             Shopper Stop
//                         </h3>
//                         <p className="text-sm">
//                             Your trusted destination for trendy, affordable, and quality products.
//                         </p>
//                     </div>

//                     <div>
//                         <h4 className="text-white font-semibold mb-3">
//                             Quick Links
//                         </h4>
//                         <ul className="space-y-2 text-sm">
//                             <li>Home</li>
//                             <li>Products</li>
//                             <li>Categories</li>
//                             <li>Contact</li>
//                         </ul>
//                     </div>

//                     <div>
//                         <h4 className="text-white font-semibold mb-3">
//                             Customer Support
//                         </h4>
//                         <ul className="space-y-2 text-sm">
//                             <li>FAQ</li>
//                             <li>Privacy Policy</li>
//                             <li>Terms & Conditions</li>
//                         </ul>
//                     </div>
//                 </div>

//                 <div className="border-t border-gray-700 text-center py-4 text-sm">
//                     © {new Date().getFullYear()} Shopper Stop. All rights reserved.
//                 </div>
//             </footer>

//         </div>
//     );
// };

// export default Home;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import slides from "../component/slides.json";
import productsData from "../component/productsData.json";

const Home = () => {
    const [index, setIndex] = useState(0);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const filteredProducts = productsData.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="w-full">


            <section className="relative h-[75vh] overflow-hidden">

                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-xl px-4 ">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-purple text-white hover:bg-white hover:text-black px-5 py-3 rounded-full shadow-lg outline-none focus:ring-2 focus:ring-purple-600"
                    />
                </div>


                <div
                    className="flex h-full transition-transform duration-700"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {slides.map((slide, i) => (
                        <div key={i} className="min-w-full relative">
                            <img
                                src={slide.image}
                                alt="slide"
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
                                <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
                                    {slide.title}
                                </h1>
                                <p className="text-gray-200 text-lg md:text-xl mb-8">
                                    {slide.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>


            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                        🔥 Trending Products
                    </h2>

                    {filteredProducts.length === 0 ? (
                        <p className="text-center text-gray-500">
                            No products found
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition overflow-hidden group"
                                >
                                    <div className="h-56 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                        />
                                    </div>

                                    <div className="p-4 text-center">
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            {product.name}
                                        </h3>
                                        <p className="text-purple-600 font-bold text-xl mt-2">
                                            ₹{product.price}
                                        </p>

                                        <Link
                                            to="/products"
                                            className="block mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                                        >
                                            View Product
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="text-center mt-14">
                        <Link
                            to="/products"
                            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-black transition"
                        >
                            View All Products →
                        </Link>
                    </div>
                </div>
            </section>


            <footer className="bg-gray-900 text-gray-300 pt-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 pb-10">
                    <div>
                        <h3 className="text-white text-2xl font-bold mb-3">
                            Shopper Stop
                        </h3>
                        <p className="text-sm">
                            Your trusted destination for trendy, affordable, and quality products.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-3">
                            Quick Links
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li>Home</li>
                            <li>Products</li>
                            <li>Categories</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-3">
                            Customer Support
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li>FAQ</li>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 text-center py-4 text-sm">
                    © {new Date().getFullYear()} Shopper Stop. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
