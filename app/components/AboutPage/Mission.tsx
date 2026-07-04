import { RocketLaunchIcon, StarIcon, CheckBadgeIcon, UserGroupIcon } from '@heroicons/react/24/solid';

const Mission = () => {
    const missionPoints = [
        {
            title: "Innovation First",
            description: "We prioritize cutting-edge technology, innovative software development, and creative custom solutions to solve complex business challenges for startups and enterprises.",
            icon: <RocketLaunchIcon className="w-8 h-8 text-blue" />
        },
        {
            title: "Customer Success",
            description: "Our clients' success is our success. We partner with you through comprehensive software development services, mobile app development, and digital transformation to achieve your business goals and drive growth.",
            icon: <StarIcon className="w-8 h-8 text-purple" />
        },
        {
            title: "Quality Excellence",
            description: "We maintain the highest standards in code quality, UI/UX design, and user experience for web applications, mobile apps, and enterprise software solutions.",
            icon: <CheckBadgeIcon className="w-8 h-8 text-blue" />
        },
        {
            title: "Collaboration",
            description: "We believe in transparent communication and collaborative partnerships with our clients throughout the software development lifecycle and project management.",
            icon: <UserGroupIcon className="w-8 h-8 text-purple" />
        }
    ];

    return (
        <div className='mx-auto max-w-7xl px-4 py-16 sm:py-24 relative overflow-hidden lg:px-8'>
            <div className="text-center mb-16">
                <h2 className='text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6'>What We Believe In</h2>
                <p className='text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed'>
                    At Bytzon, we&apos;re driven by core values that guide every decision we make and every project we build.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                {missionPoints.map((point, index) => (
                    <div key={index} className='bg-white border border-gray-150 rounded-2xl p-6 hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 transition-all duration-300 group flex flex-col items-center text-center'>
                        <div className='w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300'>{point.icon}</div>
                        <h4 className='text-lg font-bold text-gray-950 mb-2 group-hover:text-purple transition-colors duration-250'>{point.title}</h4>
                        <p className='text-gray-500 text-sm leading-relaxed'>{point.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Mission;
