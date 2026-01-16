import React, { useState } from 'react';

const Gallery = () => {
    const [stopScroll, setStopScroll] = useState(false);
    
    const cardData = [
        {
            title: "Unlock Your Creative Flow",
            image: "/images/anna/an1.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/birthday/bir23.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/kids/kids3.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/love/an5.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/bshower/bs6.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/bshower/bs8.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/haldi/haldi4.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/jungle/jungle4.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/love/an7.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/ring/ri5.webp",
        },
         {
            title: "Unlock Your Creative Flow",
            image: "/images/jungle/jungle1.webp",
        },

       
    ];

    return (
        <div 
            className="overflow-hidden w-full relative max-w-6xl mx-auto mt-10 bg-[items-center justify-center  mt-10 flex gap-2  bg-black text-white rounded-2xl px-4 py-2" 
            onMouseEnter={() => setStopScroll(true)} 
            onMouseLeave={() => setStopScroll(false)}
        >
            {/* Left Gradient Overlay */}
          
            
            {/* Marquee Content */}
            <div 
                className="flex w-fit"
                style={{ 
                    animation: `marqueeScroll ${cardData.length * 2.5}s linear infinite`,
                    animationPlayState: stopScroll ? "paused" : "running"
                }}
            >
                <div className="flex">
                    {[...cardData, ...cardData].map((card, index) => (
                        <div 
                            key={index} 
                            className="w-56 mx-4 h-56 relative group transition-all duration-300"
                        >
                            <img 
                                src={card.image} 
                                alt="card" 
                                className="w-full h-full object-cover rounded-lg" 
                            />
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Right Gradient Overlay */}
        

            {/* CSS Animation */}
            <style jsx>{`
                @keyframes marqueeScroll {
                    0% {
                        transform: translateX(0%);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
            `}</style>
        </div>
    );
};

export default Gallery;