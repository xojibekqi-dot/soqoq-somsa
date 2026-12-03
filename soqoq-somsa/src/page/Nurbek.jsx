import React from 'react'
import { IoMdHome } from "react-icons/io";
import { ImSpoonKnife } from "react-icons/im";
import { FaInfoCircle } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';
function Nurbek() {
  return (
    <>
      <div className='relative'>
        <img className='w-full h-182' src="/soqoq.jpg" alt="png" />
        <div className=''>
          <Link className='absolute top-10 hover:bg-orange-200 left-85 p-2.5 rounded-2xl pl-4 pr-4 flex items-center gap-1'>
            <IoMdHome className='w-6 h-6' />
            Bosh Sahifa
          </Link>
          <Link className='absolute top-10 hover:bg-orange-200 left-125 p-2.5 rounded-2xl pl-4 pr-4 flex items-center gap-1'>
            <ImSpoonKnife className='w-5 h-5' />
            Menyu
          </Link>
          <Link to={""} className='absolute top-10 hover:bg-orange-200 left-160 p-2.5 rounded-2xl pl-4 pr-4 flex items-center gap-1'>
            <FaInfoCircle className='w-5 h-5' />
            Biz haqimizda
          </Link>
          <Link className='absolute top-10 hover:bg-orange-200 left-205 p-2.5 rounded-2xl pl-4 pr-4 flex items-center gap-1'>
            <FiPhone className='w-5 h-5' />
            Aloqa
          </Link>

          <button className=' p-1.5 pl-7 pr-7 border rounded-3xl top-32 absolute rounded-tl-none left-30 bg-orange-100'>
            - An'anaviy tam doim siz bila! -
          </button>
          <h1 className='text-xl text-amber-800 absolute top-105 left-27'>
            O'zbek milliy ta'mi - soqoq somsa. <br /> Yomshoq xamir, mazali go'sht va <br /> betakror did!
          </h1>
          <Link className='gap-2 flex absolute top-135 text-xl items-center font-semibold text-white bg-amber-700 hover:bg-amber-800 p-2 pr-5 pl-5 rounded-2xl left-23'><FaShoppingCart className='w-6 h-6' /> Buyurtma berish</Link>
        </div>
      </div>
    </>
  )
}

export default Nurbek;
