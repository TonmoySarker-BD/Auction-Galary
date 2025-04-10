import React, { useEffect, useState } from 'react';
import Item from './Item';
import { FaRegHeart } from "react-icons/fa6";
import FavouriteItem from './FavouriteItem';


const Auction = () => {

    const [bid, setBid] = useState([]);

    const handleBid = (item) => {
        const alreadyAdded = bid.find(b => b.id === item.id);
        if (!alreadyAdded) {
            setBid([...bid, item]);
        }
    };


    const handleRemoveBid = (id) => {
        const remaingBid = bid.filter((bid) => bid.id !== id)
        setBid(remaingBid)

    }

    const total = bid.reduce((sum, item) => sum + item.currentBidPrice, 0);


    const [items, setItems] = useState([])

    useEffect(() => {
        fetch("bids.json")
            .then(res => res.json())
            .then(data => setItems(data))
    }, [])


    return (
        <div className='bg-slate-300 px-[5%] py-20'>
            <h1 className='text-[#0e2954] font-bold text-5xl py-5'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>


            <div className='grid grid-cols-[3fr_1fr] gap-10 mt-5 items-start'>
                <div className=' bg-white rounded-lg'>


                    <div className=''>
                        <div className="overflow-x-auto ">
                            <table className="table">
                                <thead>
                                    <tr className='text-black'>
                                        <th>Items</th>
                                        <th>Current Bid</th>
                                        <th>Time Left</th>
                                        <th>Bid Now</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        items.map((item) => {
                                            const isFavourite = bid.some(b => b.id === item.id);
                                            return (
                                                <Item
                                                    key={item.id}
                                                    item={item}
                                                    handleBid={handleBid}
                                                    isFavourite={isFavourite}
                                                />
                                            );
                                        })
                                    }

                                </tbody>

                            </table>
                        </div>
                    </div>

                </div>

                <div className=' bg-white rounded-lg'>
                    <div className="overflow-x-auto">
                        <table className="table">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th colSpan={4} className="text-center py-4">
                                        <div className="flex justify-center items-center gap-2 text-4xl text-black">
                                            <FaRegHeart size={32} />
                                            Favourite Items
                                        </div>
                                    </th>
                                </tr>
                            </thead>



                            <tbody>
                                {
                                    bid.length > 0 ? (
                                        bid.map((item) => (
                                            <FavouriteItem key={item.id} item={item} handleRemoveBid={handleRemoveBid} />
                                        ))
                                    ) : (
                                        <tr key="no-favorites">
                                            <td colSpan={4} className="text-center py-6">
                                                <h2 className="font-bold text-xl mb-2">No favorites yet</h2>
                                                <p>Click the heart icon on any item to add it to your favorites</p>
                                            </td>
                                        </tr>

                                    )
                                }


                            </tbody>



                            {/* foot */}
                            <tfoot>
                                <tr className="text-black text-xl">
                                    <td colSpan={1} className="">Total Bids Amount</td>
                                    <td className="text-right">${total.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>


                </div>
            </div>

        </div>
    );
};

export default Auction;