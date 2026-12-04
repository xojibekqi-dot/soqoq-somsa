
import React from 'react'
import { IoMdHome } from "react-icons/io";
import { ImSpoonKnife } from "react-icons/im";
import { FaInfoCircle } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Nurbek() {
  return (
    <div
  className="min-h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/soqoq.jpg')" }}
>

      {/* NAVBAR */}
     <nav className="flex flex-wrap items-center justify-between gap-5 px-6 md:px-12 py-6 bg-transparent">

        <h1 className="text-3xl font-black text-amber-900">
          🥟 Soqoq Somsa
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">

          <Link to="/" className="flex items-center gap-2 p-3 rounded-2xl hover:bg-orange-200">
            <IoMdHome className="w-6 h-6" />
            Bosh Sahifa
          </Link>

          <Link to="/Menyu" className="flex items-center gap-2 p-3 rounded-2xl hover:bg-orange-200">
            <ImSpoonKnife className="w-5 h-5" />
            Menyu
          </Link>

          <Link to="/BizHaqimizda" className="flex items-center gap-2 p-3 rounded-2xl hover:bg-orange-200">
            <FaInfoCircle className="w-5 h-5" />
            Biz haqimizda
          </Link>

          <Link to="/Aziz" className="flex items-center gap-2 p-3 rounded-2xl hover:bg-orange-200">
            <FiPhone className="w-5 h-5" />
            Aloqa
          </Link>

        </div>

        <Link
          to="/Menyu"
          className="flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white px-7 py-3 rounded-full transition"
        >
          <FaShoppingCart className="w-5 h-5" />
          Buyurtma
        </Link>

      </nav>

      {/* HERO - ORQA FON RASMI */}
<section className="min-h-[650px] flex items-center px-6 md:px-16 py-16">

        <div className="w-full md:w-1/2 flex flex-col items-start gap-7">

          <span className="bg-orange-100 text-amber-900 px-6 py-3 rounded-full font-semibold">
            - An'anaviy ta'm, doim siz bilan! -
          </span>

          <h1 className="text-5xl md:text-7xl font-black text-amber-900 leading-tight">
            Soqoq <br />
            Somsa
          </h1>

          <p className="text-lg md:text-xl text-amber-900 leading-relaxed">
            O'zbek milliy ta'mi - soqoq somsa.
            <br />
            Yumshoq xamir, mazali go'sht va
            <br />
            betakror did!
          </p>

          <Link
            to="/Menyu"
            className="flex items-center gap-3 text-xl font-semibold text-white bg-amber-700 hover:bg-amber-800 px-7 py-4 rounded-2xl transition"
          >
            <FaShoppingCart className="w-6 h-6" />
            Buyurtma berish
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Nurbek;
