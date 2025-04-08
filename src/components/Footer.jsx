import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="flex flex-col gap-3 text-black font-semibold rounded py-24 text-center">
                <nav>
                <a className="btn-ghost text-5xl"><span className='font-extralight text-[#003ea4]'>Auction</span> <span className='text-[#ffd337] font-bold'>Gallery</span></a>
                </nav>
                <nav>

                <ul className='menu menu-horizontal'>
                        <li className="px-3">Bid. </li>
                        <li className="px-3">Win. </li>
                        <li className="px-3">Own. </li>
                    </ul>
                </nav>
                <nav>
                <ul className="menu menu-horizontal px-1">
                        <li><a>HOME</a></li>
                        <li><a>Auctions</a></li>
                        <li><a>Categories</a></li>
                        <li><a>How to works </a></li>
                    </ul>
                </nav>
                <aside>
                    <p> © {new Date().getFullYear()} AuctionHub. All rights reserved.</p>
                </aside>
            </footer>
        </div>
    );
};

export default Footer;