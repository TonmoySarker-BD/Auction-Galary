import React from 'react';
import './hero.css';

const Hero = () => {
    return (
        <div>
            <div className="min-h-[50vh] lg:min-h-[75vh] hero-bg">
                <div className="text-neutral-content">
                    <div className= "pl-20 pt-20 lg:pl-48 lg:pt-48 max-w-4xl">
                        <h1 className="mb-5 text-5xl font-bold">Bid on Unique Items from Around the World</h1>
                        <p className="mb-5 text-gray-400">
                        Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions
                        </p>
                        <button className="btn bg-white rounded-full">Explore Auctions</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;