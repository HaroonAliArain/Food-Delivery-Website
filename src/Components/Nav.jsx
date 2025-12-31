import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";
import { dataContext } from '../Context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux'


const Nav = () => {
  let { input, setInput, categories, setCategories, showCart, setShowCart } = useContext(dataContext);
  useEffect(() => {
    let newList = food_items.filter((item) => item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
    setCategories(newList)}
  ,[input]);

  let items = useSelector(state => state.cart)

  return (
    <div className='w-full h-20 flex justify-between items-center px-10 py-15'>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
            <MdFastfood  className='w-[30px] h-[30px] text-green-500'/>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className='w-[50%] md:w-[70%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md'>
            <FaSearch className='text-green-500 w-5 h-5' />
            <input type="text" placeholder='Search items..' onChange={(e) => {setInput(e.target.value)}} value={input} className='w-full outline-none text-[16px] md:text-[20px]' />
        </form>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl cursor-pointer relative' onClick={() => setShowCart(true)}>
            <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>{items.length}</span>
            <FaBasketShopping className='w-[30px] h-[30px] text-green-500' />
        </div>
    </div>
  )
}

export default Nav