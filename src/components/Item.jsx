import React from 'react';

const Item = ({item}) => {
    
    console.log(item)
    return (

        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask rounded-md h-12 w-12">
                            <img
                            // {item.image}
                                src="https://img.daisyui.com/images/profile/demo/2@94.webp"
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
                <button className="text-4xl text-red-500">❤︎</button>
            </th>
        </tr>


    );
};

export default Item;