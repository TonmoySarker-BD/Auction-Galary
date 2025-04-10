import React from 'react';
import { FaRegHeart , FaHeart  } from "react-icons/fa6";


const Item = ({item , handleBid}) => {
    
    return (

        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask rounded-md h-12 w-12">
                            <img
                            
                                src={item.image}
                                alt="Avatar Tailwind CSS Component" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold">{item.title}
                        </div>
                    </div>
                </div>
            </td>
            <td>
                ${item.currentBidPrice}
            </td>
            <td>{item.timeLeft} left</td>
            <th>
            {/* <FaRegHeart /> */}
                <button className="text-3xl " onClick={()=> handleBid(item)}> <FaHeart color='red'/></button>
            </th>
        </tr>


    );
};

export default Item;