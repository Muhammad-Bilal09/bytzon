import Link from 'next/link';
import { ChevronRightIcon, CodeBracketIcon, SparklesIcon, CubeTransparentIcon, PencilSquareIcon, DevicePhoneMobileIcon, ShoppingCartIcon, PaintBrushIcon } from '@heroicons/react/24/outline';

const ServicesGrid = () => {
    const services = [
        {
            number: "01",
            title: "Web Development",
            description: "Gensols specializes in top-tier web development using technologies like ReactJS, Vue.js, Angular, and Node.js to build visually appealing, robust websites. Our team stays ahead of digital trends, ensuring your website effectively meets modern needs. Trust Gensols for standout results and an enhanced online presence.",
            icon: CodeBracketIcon,
            gradient: "from-purple to-brightpurple"
        },
        {
            number: "02",
            title: "AI Development",
            description: "We deliver advanced AI services that enhance business efficiency and growth, specializing in machine learning, natural language processing, and predictive analytics. Our tailored solutions automate processes and improve decision-making, driving long-term success. Partner with us to leverage AI and transform your operations.",
            icon: SparklesIcon,
            gradient: "from-brightpurple to-darkpurple"
        },
        {
            number: "03",
            title: "Blockchain Development",
            description: "Explore the future with Gensols' advanced blockchain services. Our experts deliver secure, innovative, and scalable solutions, from smart contracts to decentralized applications. Trust Gensols to elevate your business with cutting-edge blockchain technology, ensuring a competitive edge in the digital world.",
            icon: CubeTransparentIcon,
            gradient: "from-darkpurple to-purple"
        },
        {
            number: "04",
            title: "Digital Marketing",
            description: "We offer a full suite of services to enhance your online visibility and drive results. Our strategies include performance marketing to optimize ROI, social media management for audience growth, expert Google and Meta Ads for maximum visibility, targeted Snapchat Ads, SEO to improve site ranking, and influencer marketing to expand reach and credibility.",
            icon: PencilSquareIcon,
            gradient: "from-lightpurple to-purple"
        },
        {
            number: "05",
            title: "Mobile Development",
            description: "We offer essential mobile app services to boost your digital strategy. Our experts create intuitive, high-performance apps using advanced technologies like React Native and Flutter. Trust us to enhance customer engagement and drive your business growth with cutting-edge mobile solutions.",
            icon: DevicePhoneMobileIcon,
            gradient: "from-purple to-softpurple"
        },
        {
            number: "06",
            title: "WordPress / Shopify",
            description: "GENSOLS offers expert WordPress and Shopify development services. Our team delivers customized, high-performance websites and e-commerce platforms tailored to your specific needs, focusing on user experience and scalability to drive business results. Trust us to elevate your online presence.",
            icon: ShoppingCartIcon,
            gradient: "from-softpurple to-brightpurple"
        },
        {
            number: "07",
            title: "Game Development",
            description: "Dive into game development with Gensols. Our experts create immersive experiences tailored to your audience using cutting-edge technology. From mobile to console, we ensure every game is captivating from concept to launch. Trust Gensols to bring your gaming visions to life with precision and creativity.",
            icon: PaintBrushIcon,
            gradient: "from-darkpurple to-purple"
        },
        {
            number: "08",
            title: "IT Staffing",
            description: "GENSOLS leads in digital marketing, specializing in web data extraction that transforms raw data into actionable insights. Our advanced techniques ensure precise, efficient services, empowering you to optimize strategies and stay ahead. Trust GENSOLS for impactful solutions that drive growth and success.",
            icon: CodeBracketIcon,
            gradient: "from-purple to-lightpurple"
        }
    ];

    return (
        <div className='mx-auto max-w-7xl px-4 py-24 lg:px-10'>
            <div className='space-y-12'>
                {services.map((service, index) => (
                    <div key={index} className='group rounded-2xl p-8 md:p-12 bg-white border border-softpurple hover:border-purple hover:shadow-xl transition-all'>
                        <div className='grid grid-cols-1 md:grid-cols-12 gap-8 items-start'>
                            {/* Service Number */}
                            <div className='md:col-span-1'>
                                <h3 className={`text-5xl font-bold bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent`}>{service.number}</h3>
                            </div>

                            {/* Service Content */}
                            <div className='md:col-span-11'>
                                <h3 className='text-3xl md:text-4xl font-bold text-darkpurple mb-4 group-hover:text-purple transition-colors'>{service.title}</h3>
                                <p className='text-grey text-base md:text-lg leading-relaxed mb-6'>{service.description}</p>
                                
                                <Link href="/contact" className='inline-flex items-center text-purple font-semibold group-hover:text-brightpurple transition-colors hover:gap-3'>
                                    View projects
                                    <ChevronRightIcon className='h-5 w-5 ml-2 transition-transform' />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ServicesGrid;
