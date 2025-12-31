import { TiThSmall } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { GiNoodles } from "react-icons/gi";
import { IoFastFoodSharp } from "react-icons/io5";
import { GiFullPizza } from "react-icons/gi";
import { FaBurger } from "react-icons/fa6";


const Categories = [
    {
        id: 1,
        name: "All",
        key: "all",
        image: <TiThSmall  className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 2,
        name: "Breakfast",
        key: "breakfast",
        image: <MdFreeBreakfast className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 3,
        name: "Soup",
        key: "soups",
        image: <TbSoupFilled className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 4,
        name: "Pasta",
        key: "pasta",
        image: <GiNoodles className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 5,
        name: "Main Course",
        key: "main_course",
        image: <IoFastFoodSharp className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 6,
        name: "Pizza",
        key: "pizza",
        image: <GiFullPizza className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id: 7,
        name: "Burger",
        key: "burger",
        image: <FaBurger className="w-[60px] h-[60px] text-green-500" />
    },
]

export default Categories;