const ServicesHero = ({ headingTag = 'h1' }: { headingTag?: 'h1' | 'h2' }) => {
    return (
        <div className='mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 relative overflow-hidden'>
            {/* Background ambient lighting */}
            <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple/5 rounded-full blur-3xl -z-10"></div>

            <div className='text-center'>
                {headingTag === 'h1' ? (
                    <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6'>
                        Our Expert Services
                    </h1>
                ) : (
                    <h2 className='text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-6'>
                        Our Expert Services
                    </h2>
                )}
                <p className='text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-0 leading-relaxed'>
                    Explore software engineering and growth marketing services tailored to your product, audience, and business goals.
                </p>
            </div>
        </div>
    );
};

export default ServicesHero;
