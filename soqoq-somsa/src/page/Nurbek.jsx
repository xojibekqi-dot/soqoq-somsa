
import React, { useState } from 'react'
import { IoMdHome } from "react-icons/io"
import { ImSpoonKnife } from "react-icons/im"
import {
  FaInfoCircle,
  FaShoppingCart,
  FaBars,
  FaTimes
} from "react-icons/fa"
import { FiPhone } from "react-icons/fi"
import { Link } from 'react-router-dom'

function Nurbek() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/soqoq.jpg')" }}
    >
      <nav className="relative z-50 flex items-center justify-between flex-wrap gap-3 px-4 sm:px-6 md:px-12 py-5">

        <Link to="/" onClick={closeMenu}>
          <h1 className="text-2xl sm:text-3xl font-black text-amber-900">
            🥟 Soqoq Somsa
          </h1>
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-amber-900 p-2"
          aria-label="Menyuni ochish"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`
          ${menuOpen ? 'flex' : 'hidden'}
          md:flex
          absolute md:static
          top-full left-0 right-0
          md:w-auto w-full
          flex-col md:flex-row
          items-stretch md:items-center
          gap-2 md:gap-4
          bg-orange-50 md:bg-transparent
          p-5 md:p-0
          shadow-lg md:shadow-none
          rounded-b-2xl md:rounded-none
        `}>

          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 p-3 rounded-xl hover:bg-orange-200 transition"
          >
            <IoMdHome className="w-6 h-6" />
            Bosh sahifa
          </Link>

          <Link
            to="/Menyu"
            onClick={closeMenu}
            className="flex items-center gap-2 p-3 rounded-xl hover:bg-orange-200 transition"
          >
            <ImSpoonKnife className="w-5 h-5" />
            Menyu
          </Link>

          <Link
            to="/BizHaqimizda"
            onClick={closeMenu}
            className="flex items-center gap-2 p-3 rounded-xl hover:bg-orange-200 transition"
          >
            <FaInfoCircle className="w-5 h-5" />
            Biz haqimizda
          </Link>

          <Link
            to="/aloqa"
            onClick={closeMenu}
            className="flex items-center gap-2 p-3 rounded-xl hover:bg-orange-200 transition"
          >
            <FiPhone className="w-5 h-5" />
            Aloqa
          </Link>

          <Link
            to="/Menyu"
            onClick={closeMenu}
            className="flex md:hidden items-center justify-center gap-2 bg-amber-700 text-white px-5 py-3 rounded-full"
          >
            <FaShoppingCart />
            Buyurtma
          </Link>
        </div>

        <Link
          to="/Menyu"
          className="hidden md:flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white px-7 py-3 rounded-full transition"
        >
          <FaShoppingCart className="w-5 h-5" />
          Buyurtma
        </Link>

      </nav>

      <section className="min-h-[550px] md:min-h-[650px] flex items-center px-5 sm:px-8 md:px-16 py-12 md:py-16">

        <div className="w-full md:w-1/2 flex flex-col items-start gap-5 md:gap-7">

          <span className="bg-orange-100 text-amber-900 px-4 sm:px-6 py-3 rounded-full font-semibold text-sm sm:text-base">
            An'anaviy ta'm, doim siz bilan!
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-amber-900 leading-tight">
            Soqoq <br />
            Somsa
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-amber-900 leading-relaxed">
            O'zbek milliy ta'mi - soqoq somsa.
            <br className="hidden sm:block" />
            Yumshoq xamir, mazali go'sht va
            <br className="hidden sm:block" />
            betakror did!
          </p>

          <Link
            to="/Menyu"
            className="flex items-center gap-3 text-base sm:text-xl font-semibold text-white bg-amber-700 hover:bg-amber-800 px-5 sm:px-7 py-3 sm:py-4 rounded-2xl transition"
          >
            <FaShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
            Buyurtma berish
          </Link>

        </div>
      </section>
    </div>
  )
}

export default Nurbek
