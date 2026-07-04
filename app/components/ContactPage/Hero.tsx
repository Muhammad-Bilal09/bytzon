const ContactHero = () => {
    return (
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative overflow-hidden'>
            {/* Background glow orbs */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className='text-center py-16 sm:py-24 relative z-10'>
                <div className='mb-4'>
                </div>
                <h1 className='text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight my-6'>
                    Let&apos;s Connect
                </h1>
                <p className='text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed'>
                    Have a project in mind? We&apos;d love to hear from you. Get in touch with our team and let&apos;s build something amazing together.
                </p>
            </div>
        </div>
    )
}

export default ContactHero;
