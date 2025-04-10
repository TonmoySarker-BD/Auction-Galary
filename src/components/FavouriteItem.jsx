import React from 'react';
import { IoClose } from "react-icons/io5";
import { toast } from 'react-toastify';



const FavouriteItem = ({ item, handleRemoveBid }) => {
    const notify = () => toast.error(`${item.title} Remove to favorites!`);
    return (
        <tr>
            <td colSpan={4}>
                <div className='flex justify-between items-center gap-4'>

                    <div className='h-20 w-20 flex-shrink-0'>
                        <img src={item.image} alt={item.title} className="h-full w-full object-cover rounded" />
                    </div>

                    <div className='flex flex-col flex-grow'>
                        <h2 className="font-semibold text-lg">{item.title}</h2>
                        <div className='flex justify-between text-sm text-gray-600'>
                            <p>${item.currentBidPrice}</p>
                            <p>Bids: {item.bidsCount}</p>
                        </div>
                    </div>

                    <div className="ml-4" >
                        <div className='-mt-10'>
                            <button onClick={() => {
                                handleRemoveBid(item.id);
                                notify();
                            }}
                                className="cursor-pointer hover:text-red-700">
                                <IoClose size={20} />
                            </button>
                        </div>

                    </div>
                </div>
            </td>
        </tr>

    );
};

export default FavouriteItem;