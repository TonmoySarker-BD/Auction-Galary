import React from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { toast } from 'react-toastify';

const Item = ({ item, handleBid, isFavourite }) => {

    const notify = () => toast.success(`${item.title} added to favorites!`);

    const handleClick = () => {
        if (!isFavourite) {
            handleBid(item);
            notify();
        }
    };

    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask rounded-md h-12 w-12">
                            <img src={item.image} alt={item.title} />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold">{item.title}</div>
                    </div>
                </div>
            </td>
            <td>${item.currentBidPrice}</td>
            <td>{item.timeLeft} left</td>
            <th>
                <button
                    className={`text-3xl ${isFavourite ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-110 transition-transform duration-200'}`}
                    onClick={handleClick}
                    disabled={isFavourite}
                >
                    {isFavourite ? <FaHeart color="red" /> : <FaRegHeart />}
                </button>
            </th>
        </tr>
    );
};

export default Item;
