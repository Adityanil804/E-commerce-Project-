import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">


      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Shopper Stop
          </h1>
          <p className="text-lg md:text-xl text-purple-100">
            Your one-stop destination for smart, simple, and secure online shopping.
          </p>
        </div>
      </section>

     
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              <span className="font-semibold text-purple-600">Shopper Stop</span> is a
              modern e-commerce platform built to make online shopping fast,
              reliable, and enjoyable. From trending products to daily essentials,
              we bring everything you need to your fingertips.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This project is designed with a focus on performance, clean UI,
              and real-world shopping features like authentication, cart
              management, and product browsing.
            </p>
          </div>

         
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-3xl font-bold text-purple-600">100+</h3>
              <p className="text-gray-600 mt-2">Products</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-3xl font-bold text-purple-600">Fast</h3>
              <p className="text-gray-600 mt-2">Performance</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-3xl font-bold text-purple-600">Secure</h3>
              <p className="text-gray-600 mt-2">Authentication</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-3xl font-bold text-purple-600">Modern</h3>
              <p className="text-gray-600 mt-2">UI/UX</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to create a seamless online shopping experience by
            combining clean design, powerful functionality, and secure
            technology. Shopper Stop aims to be simple for users and scalable
            for future growth.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Explore?
          </h2>
          <p className="text-gray-600 mb-6">
            Browse our products and experience shopping made easy.
          </p>
          <Link
            to="/products"
            className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Explore Products
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
