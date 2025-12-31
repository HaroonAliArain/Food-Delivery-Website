import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiRoastChicken } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';



const Card = ({name, image, id, price, type}) => {
  let dispatch = useDispatch() 

  return (
    <div className='w-[300px] h-[400px] p-3 bg-white rounded-lg flex flex-col gap-3 hover:border-4 border-green-300 transition-all'>
        <div className='w-full h-[60%] overflow-hidden object-cover rounded-lg'>
            <img src={image} alt="Food Image" />
        </div>
        
        <div className='text-xl font-semibold'>{name}</div>

        <div className='flex justify-between items-center text-green-500 font-semibold text-[18px]'>
            <div>Rs {price}/-</div>
            <div className='flex justify-center items-center gap-2 '>
                {type == "veg" ? <LuLeafyGreen /> : <GiRoastChicken /> }
                <span>{type}</span>
            </div>
        </div>

        <button className='w-full p-3 bg-green-500 rounded-lg text-white font-semibold hover:bg-black transition-all cursor-pointer' onClick={() => {dispatch(AddItem({id: id, name: name, price: price, image:image, quantity: 1})), toast.success("Item are added")}}>Add to Dish</button>
    </div>
  )
}

export default Card