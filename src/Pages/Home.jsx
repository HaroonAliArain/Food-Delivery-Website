import React, { useContext } from 'react'
import Nav from '../Components/Nav'
import Categories from '../Categories'
import Card from '../Components/Card'
import { food_items } from '../food.js'
import { dataContext } from '../Context/UserContext.jsx'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../Components/Card2.jsx'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const Home = () => {
    const { categories, setCategories, input, showCart, setShowCart } = useContext(dataContext);

    function filter(categoryKey) {
        if (categoryKey === "all") {
            setCategories(food_items);
        } else {
            const newList = food_items.filter(
                (item) => item.food_category === categoryKey
            );
            setCategories(newList);
        }
    }

    let items = useSelector(state => state.cart)
    let subTotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    let deliveryFee = items.length === 0 ? 0 : 20;
    let taxes = subTotal * 0.5 / 100;
    let totalBill = Math.ceil(subTotal + deliveryFee + taxes);

    return (
        <div className='bg-slate-200 w-full min-h-screen'>
            <Nav />
            {!input ? <div className='flex flex-wrap justify-center items-center gap-5 w-full px-5'>
                {Categories.map((item) => (
                    <div
                        key={item.id}
                        className='w-[145px] h-[150px] bg-white flex flex-col justify-start items-start gap-5 p-5 text-[18px] font-semibold rounded-lg shadow-xl hover:bg-green-100 cursor-pointer transition-all duration-200'
                        onClick={() => filter(item.key)}
                    >
                        {item.image}
                        {item.name}
                    </div>
                ))}
            </div> : null}

            <div className='w-full flex flex-wrap gap-5 px-5 py-8 justify-center items-center'>
                {categories.length > 1 ?
                    (categories?.map((item) => (
                        <Card
                            key={item.id}
                            id={item.id}
                            name={item.food_name}
                            image={item.food_image}
                            price={item.price}
                            type={item.food_type}
                        />
                    ))
                    ) :
                    <div className='w-full flex justify-center items-center mt-20'>
                        <span className='text-2xl text-green-400 font-semibold'>No Dish Found</span>
                    </div>
                }

            </div>

            <div className={`w-[80vw] flex flex-col items-center md:w-[55vw] xl:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 ${showCart ? "translate-x-0" : "translate-x-full"}`}>
                <header className='w-full flex justify-between items-center mb-5'>
                    <span className='text-green-400 text-[18px] font-semibold'>Order Items</span>
                    <RxCross2 className='w-5 h-8 text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600 transition-all duration-1000' onClick={() => setShowCart(false)} />
                </header>

                {items.length > 0 ?
                    <>
                        <div className='w-full flex-1 overflow-y-auto'>
                            {items.map((item) =>
                                <Card2
                                    id={item.id}
                                    name={item.name}
                                    image={item.image}
                                    price={item.price}
                                    quantity={item.quantity}
                                />
                            )}
                        </div>

                        <div className='w-full border-t-2 border-b-2 border-gray-600 flex flex-col gap-2 px-8 py-2 mt-5'>
                            <div className='w-full flex justify-between items-center'>
                                <span className='text-gray-600 text-lg font-semibold'>Sub Total:</span>
                                <span className='text-green-400 font-semibold text-lg'>Rs: {subTotal}/-</span>
                            </div>
                            <div className='w-full flex justify-between items-center'>
                                <span className='text-gray-600 text-lg font-semibold'>Delivery Fees:</span>
                                <span className='text-green-400 font-semibold text-lg'>Rs: {deliveryFee}/-</span>
                            </div>
                            <div className='w-full flex justify-between items-center'>
                                <span className='text-gray-600 text-lg font-semibold'>Taxes:</span>
                                <span className='text-green-400 font-semibold text-lg'>Rs: {taxes}/-</span>
                            </div>
                        </div>

                        <div className='w-full flex justify-between items-center px-8 py-3'>
                            <span className='text-gray-600 text-xl font-semibold'>Total Bill:</span>
                            <span className='text-green-400 font-semibold text-xl'>Rs: {totalBill}/-</span>
                        </div>

                        <button className='w-[80%] flex justify-center items-center p-3 my-3 bg-green-500 rounded-lg text-white font-semibold hover:bg-black transition-all cursor-pointer' onClick={() => toast.success("Order Placed")}>
                            Place Order
                        </button>
                    </>
                    :
                    <div className='w-full flex justify-center items-center mt-20'>
                        <span className='text-2xl text-green-400 font-semibold'>Empty Cart</span>
                    </div>
                }

            </div>
        </div>
    )
}

export default Home;
