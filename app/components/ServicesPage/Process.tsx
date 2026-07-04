const ServiceProcess = () => {
    const steps = [
        {
            number: "01",
            title: "Discovery & Analysis",
            description: "We understand your business vision, conduct thorough industry analysis, and identify strategic opportunities to leverage cutting-edge technology for maximum business impact."
        },
        {
            number: "02",
            title: "Strategic Planning",
            description: "We create a comprehensive software development roadmap with clear milestones, realistic timelines, and measurable deliverables tailored to your business objectives."
        },
        {
            number: "03",
            title: "Development & Innovation",
            description: "Our expert software development team builds innovative solutions using cutting-edge technologies, industry best practices, and agile development methodologies."
        },
        {
            number: "04",
            title: "Launch & Support",
            description: "We deploy your solution with precision, ensure seamless system integration, and provide ongoing technical support for sustained business success."
        }
    ];

    return (
        <div className='mx-auto max-w-7xl py-20 px-6 sm:px-12 lg:py-24 lg:px-16 bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] rounded-3xl my-24 shadow-2xl relative overflow-hidden border border-white/5'>
            {/* Ambient visual background glow */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/5 text-white/80 font-bold text-xs tracking-wider uppercase mb-3">
                    Our Workflow
                </span>
                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4'>How We Deliver Excellence</h2>
                <p className='text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed'>
                    Our proven software development methodology ensures successful delivery of custom software solutions from start to finish with exceptional results.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative'>
                {steps.map((step, index) => (
                    <div key={index} className='relative group'>
                        <div className='bg-white/5 border border-white/8 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-left h-full hover:bg-white/8 hover:border-white/12 hover:shadow-lg transition-all duration-300'>
                            <span className='inline-block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue to-purple mb-4'>{step.number}</span>
                            <h4 className='text-xl font-bold text-white mb-3 group-hover:text-purple transition-colors duration-250'>{step.title}</h4>
                            <p className='text-gray-400 text-sm leading-relaxed'>{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ServiceProcess;
