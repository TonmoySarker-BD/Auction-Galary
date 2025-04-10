import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 px-[5%] shadow-sm" >

                <div className="navbar-start">
                    <a href="#" className="btn btn-ghost text-3xl">
                        <span className='font-extralight text-[#003ea4]'>Auction</span>
                        <span className='text-[#ffd337] font-bold'>Gallery</span>
                    </a>
                </div>




                <div className="navbar-center flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><a>HOME</a></li>
                        <li><a>Auctions</a></li>
                        <li><a>Categories</a></li>
                        <li><a>How to works </a></li>
                    </ul>
                </div>




                <div className="navbar-end flex gap-2">

                    <button className="btn btn-ghost btn-circle">
                        <div className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
                            <span className="badge badge-xs badge-primary indicator-item">
                                6
                            </span>
                        </div>
                    </button>
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                src="https://i.postimg.cc/VsJzs7By/Tonmoy-Sarker.jpg"
                                alt="User Avatar"
                            />
                        </div>
                    </div>



                </div>
            </div>
        </div>
    );
};

export default Navbar;