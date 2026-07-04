const Stats = () => {
    const stats = [
        {
            number: "100+",
            label: "Projects Completed"
        },
        {
            number: "100+",
            label: "Happy Clients"
        },
        {
            number: "8+",
            label: "Years Experience"
        },
        {
            number: "25+",
            label: "Team Members"
        }
    ];

    return (
        <div className='mx-auto max-w-7xl px-4 py-12 sm:py-20 lg:px-8'>
            <style>{`
                @keyframes scroll {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(calc(-280px * ${stats.length} - 2rem * ${stats.length}));
                    }
                }
                .scroll-container {
                    overflow: hidden;
                    position: relative;
                    width: 100%;
                }
                .scroll-container::before,
                .scroll-container::after {
                    content: "";
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    width: 80px;
                    z-index: 2;
                    pointer-events: none;
                }
                .scroll-container::before {
                    left: 0;
                    background: linear-gradient(to right, white, transparent);
                }
                .scroll-container::after {
                    right: 0;
                    background: linear-gradient(to left, white, transparent);
                }
                .scroll-content {
                    display: flex;
                    gap: 2rem;
                    animation: scroll 30s linear infinite;
                    width: max-content;
                }
                .scroll-content:hover {
                    animation-play-state: paused;
                }
            `}</style>
            <div className='scroll-container py-4'>
                <div className='scroll-content'>
                    {[...stats, ...stats, ...stats].map((stat, index) => (
                        <div 
                            key={index} 
                            className="bg-white border border-gray-150 shadow-sm hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 rounded-3xl p-8 flex-shrink-0 text-center transition-all duration-300"
                            style={{ minWidth: '280px' }}
                        >
                            <h3 className='text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue to-purple mb-3'>{stat.number}</h3>
                            <p className='text-sm font-bold text-gray-500 uppercase tracking-wider'>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Stats;