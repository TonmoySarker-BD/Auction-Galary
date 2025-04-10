import React, { useEffect, useState } from 'react';
import Item from './Item';


const Auction = () => {

    const [items, setItems] = useState([])

    useEffect(() => {
        fetch("bids.json")
            .then(res => res.json())
            .then(data => setItems(data))
    }, [])


    return (
        <div className='bg-slate-300 px-[5%] py-40'>
            <h1 className='text-[#0e2954] font-bold text-5xl py-5'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>


            <div className='flex gap-10 mt-5'>
                <div className='w-9/12 bg-white rounded-lg'>


                    <div className=''>
                        <div className="overflow-x-auto ">
                            <table className="table">
                                {/* head */}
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
                                        items.map((item)=> <Item key={item.id} item= {item}></Item>)
                                    }
                                   
                                </tbody>
                        
                            </table>
                        </div>
                    </div>

                </div>

                <div className='w-3/12 bg-white rounded-lg'>
                    <h1>favourite section</h1>

                </div>
            </div>

        </div>
    );
};

export default Auction;