
import React from "react";

const products = [
  {
    name: "Soqoq Somsa",
    price: "18 000 so'm",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
  },
  {
    name: "Kartoshkali Somsa",
    price: "15 000 so'm",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
  },
  {
    name: "Go'shtli Somsa",
    price: "32 000 so'm",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500",
  },
  {
    name: "Qovoqli Somsa",
    price: "16 000 so'm",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500",
  },
  {
    name: "Tovuqli Somsa",
    price: "29 000 so'm",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
  },
  {
    name: "Pishloqli Somsa",
    price: "20 000 so'm",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
  },
  {
    name: "Mini Somsa",
    price: "15 000 so'm",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
  },
  {
    name: "Maxsus Somsa",
    price: "35 000 so'm",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500",
  },
  {
    name: "Oilaviy Somsa",
    price: "85 000 so'm",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
  },
];

function Shoxruz() {
  return (
    <section
      id="menyu"
      className="min-h-screen bg-[#fff5e9] p-5 sm:p-8 lg:p-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-amber-700 font-bold tracking-widest uppercase mb-3">
            SOQOQ SOMSA
          </p>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#542414]">
            Bizning menyu
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Eng mazali va yangi pishirilgan somsalarimiz!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-52 object-cover rounded-xl"
              />

              <h2 className="font-bold text-xl text-[#542414] mt-4">
                {product.name}
              </h2>

              <p className="text-orange-700 font-bold text-lg mt-2">
                {product.price}
              </p>

              <a
                href="tel:+998945198079"
                className="block text-center bg-[#542414] text-white w-full py-3 rounded-xl mt-4 hover:bg-amber-800 transition"
              >
                Buyurtma berish
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Shoxruz;
