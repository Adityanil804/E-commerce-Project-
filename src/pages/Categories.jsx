import React from "react";
import { Link } from "react-router-dom";
import categories from "../component/catrgories.json"

const Categories = () => {
    return (
        <div className="min-h-screen bg-gray-50">


            <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-4xl font-bold mb-2">Shop by Category</h1>
                    <p className="text-purple-100">
                        Explore products by category and find what you love
                    </p>
                </div>
            </section>


            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            to={`/products?category=${category.name}`}
                            className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                        >
                            {/* Image */}
                            <div className="h-52 overflow-hidden">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                                />
                            </div>


                            <div className="p-5 text-center">
                                <h2 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600">
                                    {category.name}
                                </h2>
                                <p className="text-gray-500 mt-2 text-sm">
                                    Explore top {category.name} products
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Categories;
