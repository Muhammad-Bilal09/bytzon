import Link from 'next/link';

const ServicesCTA = () => {
    return (
        <div className='mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8'>
            <div className='relative bg-gradient-to-r from-blue via-brightpurple to-purple rounded-3xl p-8 sm:p-12 md:p-16 text-center overflow-hidden shadow-xl shadow-purple/10'>
                {/* Background accent */}
                <div className='absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none'></div>
                <div className='absolute -left-20 -bottom-20 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none'></div>
                
                <div className='relative z-10 space-y-6 max-w-3xl mx-auto'>
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight'>Ready to Transform Your Business?</h2>
                    <p className='text-sm sm:text-base md:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto'>
                        Get started with Bytzon today. Our team is ready to discuss your project and create a custom, high-performance solution tailored to your exact needs.
                    </p>
                    <div className='pt-4 flex flex-col sm:flex-row gap-4 justify-center'>
                        <Link href="/contact" className='bg-white text-purple font-bold py-4 px-8 rounded-xl hover:bg-purple-50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-block text-center'>
                            Schedule a Consultation
                        </Link>
                        <Link href="/about" className='bg-white/10 border border-white/20 text-white font-bold py-4 px-8 rounded-xl hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-block text-center'>
                            Learn More About Us
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesCTA;
