import React from 'react'
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
import Image1 from "../assets/image1.avif"
import { useDispatch } from 'react-redux';
import { DecrementQuantity, IncrementQuantity, RemoveItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const Card2 = ({ id, name, image, price, quantity }) => {
    let dispatch = useDispatch()
    return (
        <div className='w-full h-[150px] flex justify-between items-center my-5 py-2 shadow-lg rounded-xl'>
            <div className='w-[65%] h-full flex justify-start items-center gap-5 px-3'>
                <div className='w-[200px] h-[150px] shrink-0'>
                    <img
                        src={image}
                        alt={name}
                        className='w-full h-full object-cover rounded-xl'
                    />
                </div>            
                <div className='flex flex-col justify-start items-start gap-4'>
                    <div className='text-[18px] font-semibold'>{name}</div>
                    <div className='w-[100px] flex justify-between items-center p-1.5 bg-white border-2 border-green-500 rounded-xl'>
                        <FaMinus className='border-r-2 border-green-500 pr-2 text-xl cursor-pointer' onClick={() => quantity > 1 ? dispatch(DecrementQuantity({id})) : dispatch(RemoveItem(id)) } />
                        <span className='font-semibold'>{quantity}</span>
                        <FaPlus className='border-l-2 border-green-500 pl-2 text-xl cursor-pointer' onClick={() => dispatch(IncrementQuantity({id}))} />
                    </div>
                </div>
            </div>

            <div className='w-[15%] h-full flex flex-col justify-evenly items-end pr-5'>
                <div className='text-green-500 text-[18px] font-semibold'>Rs {price}/-</div>
                <MdDelete className='text-red-400 text-xl mr-5' onClick={() => {dispatch(RemoveItem(id)), toast.error("Item Deleted")}} />
            </div>
        </div>
    )
}

export default Card2