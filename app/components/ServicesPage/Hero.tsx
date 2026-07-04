import Link from 'next/link';
import { services } from "@/constent/constent";

const ServicesHero = ({ headingTag = 'h1' }: { headingTag?: 'h1' | 'h2' }) => {
    return (
        <div className='mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8 relative overflow-hidden'>
            {/* Background ambient lighting */}
            <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple/5 rounded-full blur-3xl -z-10"></div>

            <div className='text-center'>
                <div className='mb-4'>
                    <span className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-softpurple/40 border border-purple/15 text-purple font-semibold text-xs tracking-wider uppercase'>
                        <span className="w-2 h-2 rounded-full bg-purple"></span>
                        At Bytzon - We Offer
                    </span>
                </div>
                {headingTag === 'h1' ? (
                    <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6'>
                        Our Expert Services
                    </h1>
                ) : (
                    <h2 className='text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-6'>
                        Our Expert Services
                    </h2>
                )}
                <p className='text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed'>
                    Explore our professional agency services including custom web development, native and cross-platform mobile apps, enterprise AI integration, secure blockchain protocols, and scalable technology consulting.
                </p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <Link 
                                key={service.id} 
                                href={service.link}
                                className='group relative block p-8 rounded-2xl bg-white border border-gray-150 shadow-md hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1.5 hover:border-purple/20 transition-all duration-300 overflow-hidden cursor-pointer'
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300`}></div>
                                <div className="flex flex-col items-center text-center">
                                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className='w-7 h-7 text-white' />
                                    </div>
                                    <h3 className='text-xl font-bold text-gray-950 mb-3 group-hover:text-purple transition-colors duration-200'>
                                        {service.title}
                                    </h3>
                                    <p className='text-gray-600 text-sm leading-relaxed text-center'>
                                        {service.description}
                                    </p>
                                </div>
                                <div className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r ${service.gradient} w-0 group-hover:w-full transition-all duration-300`}></div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ServicesHero;