'use client';

import Image from "next/image";
import { useState } from "react";
import teamOne from "@/assets/team/mr_bilal.png"
import teamTwo from "@/assets/team/mr_hussnain.png"
import teamThree from "@/assets/team/mr_daniyal.png"
import teamFour from "@/assets/team/mr_saeed.png"
import teamFive from "@/assets/team/laiba.png"
import teamSix from "@/assets/team/abdul rehman.jpeg"
import teamSeven from "@/assets/team/oneImg.png"
import teameight from "@/assets/team/secondImg.png"
import teamNine from "@/assets/team/thirdImg.png"
import teamTen from "@/assets/team/fouthImg.png"
import teamEleven from "@/assets/team/fifthImg.png"
import teamTwelve from "@/assets/team/sixImg.png"
import teamthirty from "@/assets/team/seventhImg.png"
import teamFourty from "@/assets/team/eighthImg.png"
import teamfifity from "@/assets/team/ninthImg.png"
import ceoImage from "@/assets/team/ceo.jpeg"

interface TeamMember {
    name: string;
    role: string;
    image: any;
    size: "large" | "medium" | "small" | "ceo";
    x: number;
    y: number;
}

const TeamComponent = () => {
    const [hoveredMember, setHoveredMember] = useState<number | null>(null);

    const team: TeamMember[] = [
        {
            name: "Abdullah Saighal",
            role: "CEO & Founder, Bytzon",
            image: ceoImage,
            size: "ceo",
            x: 50,
            y: 50
        },
        {
            name: "ABDUL REHMAN",
            role: "Senior BUSINESS DEVELOPMENT",
            image: teamSix,
            size: "large",
            x: 25,
            y: 25
        },
        {
            name: "SAEED",
            role: "FULL STACK DEVELOPER",
            image: teamFour,
            size: "medium",
            x: 75,
            y: 25
        },
        {
            name: "ZAHID HUSSAIN",
            role: "TEAM LEAD",
            image: teamTwo,
            size: "large",
            x: 20,
            y: 75
        },
        {
            name: "MUHAMMAD BILAL",
            role: "FULL STACK DEVELOPER",
            image: teamOne,
            size: "medium",
            x: 80,
            y: 75
        },
        {
            name: "LAIBA AZEEM",
            role: "HR MANAGER",
            image: teamFive,
            size: "small",
            x: 35,
            y: 15
        },
        {
            name: "DANIAL",
            role: "QA ENGINEER",
            image: teamThree,
            size: "small",
            x: 65,
            y: 15
        },
        {
            name: "JOHN SMITH",
            role: "BUSINESS DEVELOPMENT",
            image: teamSeven,
            size: "small",
            x: 15,
            y: 50
        },
        {
            name: "SARAH JOHNSON",
            role: "UI/UX DESIGNER",
            image: teameight,
            size: "small",
            x: 85,
            y: 50
        },
        {
            name: "MICHAEL BROWN",
            role: "BUSINESS DEVELOPMENT",
            image: teamNine,
            size: "small",
            x: 35,
            y: 85
        },
        {
            name: "EMILY DAVIS",
            role: "PROJECT MANAGER",
            image: teamTen,
            size: "small",
            x: 65,
            y: 85
        },
        {
            name: "DAVID WILSON",
            role: "BUSINESS DEVELOPMENT",
            image: teamEleven,
            size: "small",
            x: 50,
            y: 20
        },
        {
            name: "JENNIFER MILLER",
            role: "FULL STACK DEVELOPER",
            image: teamTwelve,
            size: "small",
            x: 50,
            y: 80
        },
        {
            name: "ROBERT TAYLOR",
            role: "MOBILE DEVELOPER",
            image: teamthirty,
            size: "small",
            x: 10,
            y: 30
        },
        {
            name: "LISA ANDERSON",
            role: "BUSINESS DEVELOPMENT",
            image: teamFourty,
            size: "small",
            x: 90,
            y: 30
        },
        {
            name: "CHRISTOPHER THOMAS",
            role: "BUSINESS DEVELOPMENT",
            image: teamfifity,
            size: "small",
            x: 10,
            y: 70
        },
    ];

    const getSizeClasses = (size: "large" | "medium" | "small" | "ceo") => {
        switch (size) {
            case 'medium':
                return 'w-16 h-16 sm:w-22 sm:h-22 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-40 xl:h-40';
            case 'large':
                return 'w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-46 xl:h-46';
            case 'ceo':
                return 'w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 xl:w-56 xl:h-56';
            default:
                return 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20';
        }
    };

    const getBorderClasses = (size: "large" | "medium" | "small" | "ceo") => {
        switch (size) {
            case 'ceo':
                return 'border-2 sm:border-4 border-yellow-400 shadow-lg sm:shadow-2xl';
            case 'large':
                return 'border-2 sm:border-3 border-blue-400 shadow-md sm:shadow-xl';
            case 'medium':
                return 'border border-green-400 sm:border-2 shadow-sm sm:shadow-lg';
            case 'small':
                return 'border border-purple-300 sm:border-2 shadow-sm sm:shadow-md';
            default:
                return 'border-2 border-white';
        }
    };

    return (
        <div className='mx-auto max-w-7xl px-3 sm:px-4 py-8 sm:py-12 lg:py-20 mb-6 lg:px-8'>
            {/* Team Organization Schema for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "name": "Bytzon",
                        "url": "https://www.bytzon.com",
                        "employee": team.map(member => ({
                            "@type": "Person",
                            "name": member.name,
                            "jobTitle": member.role,
                            "worksFor": {
                                "@type": "Organization",
                                "name": "Bytzon",
                            }
                        }))
                    })
                }}
            />

            <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-softpurple/40 border border-purple/15 text-purple font-semibold text-xs tracking-wider uppercase mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple"></span>
                    Our Team
                </span>
                <h2 className='text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mt-2'>Meet Our Experts</h2>
                <p className='text-gray-500 text-sm sm:text-base mt-3 max-w-2xl mx-auto font-medium italic px-2'>
                    &quot;Taking pleasure in your work leads to perfection.&quot;
                </p>
            </div>

            {/* Desktop Grid View - Hidden on mobile/tablet */}
            <div className="hidden md:block relative w-full h-auto min-h-[400px] lg:min-h-[600px] flex items-center justify-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-blue-50">
                {team.map((member, index) => (
                    <div
                        key={index}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out hover:duration-300 cursor-pointer group"
                        style={{
                            left: `${member.x}%`,
                            top: `${member.y}%`,
                            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                        onMouseEnter={() => setHoveredMember(index)}
                        onMouseLeave={() => setHoveredMember(null)}
                    >
                        <div
                            className={`
                                ${getSizeClasses(member.size)} 
                                ${getBorderClasses(member.size)}
                                rounded-full overflow-hidden transition-all duration-500 
                                relative bg-white flex-shrink-0
                                group-hover:scale-110 group-hover:z-50
                                group-hover:rotate-3 transform-gpu
                                hover:shadow-2xl
                            `}
                        >
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className='object-cover transition-transform duration-500 group-hover:scale-105'
                                sizes="(max-width: 1024px) 120px, 150px"
                            />
                            <div className='absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full'></div>
                        </div>
                        <div className='
                            absolute -bottom-1 left-1/2 -translate-x-1/2 translate-y-full 
                            bg-white rounded-lg shadow-xl p-2 opacity-0 group-hover:opacity-100 
                            transition-all duration-300 whitespace-nowrap z-50 pointer-events-none 
                            border border-purple-200 min-w-[140px] text-center mt-1
                            transform group-hover:translate-y-0 group-hover:scale-100
                            backdrop-blur-sm bg-white/95
                        '>
                            <h4 className='text-darkpurple font-bold text-sm mb-0.5'>{member.name}</h4>
                            <p className='text-purple text-xs font-semibold'>{member.role}</p>
                        </div>

                        {member.size === 'ceo' && (
                            <div className='absolute inset-0 rounded-full border-2 border-yellow-400 animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                        )}
                    </div>
                ))}
            </div>

            {/* Mobile and Tablet Grid View */}
            <div className='md:hidden'>
                <div className='grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3'>
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className='
                                bg-white rounded-lg p-2 sm:p-3 shadow-sm hover:shadow-md 
                                transition-all duration-300 hover:scale-105 text-center border border-gray-100
                            '
                            onMouseEnter={() => setHoveredMember(index)}
                            onMouseLeave={() => setHoveredMember(null)}
                        >
                            <div className='w-full aspect-square rounded-lg overflow-hidden mb-1 sm:mb-2 mx-auto relative'>
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className='w-full h-full object-cover'
                                    sizes="(max-width: 640px) 70px, 100px"
                                />
                            </div>
                            <h4 className='font-bold text-xs sm:text-sm text-darkpurple mb-0.5 line-clamp-2 leading-tight'>{member.name}</h4>
                            <p className='text-xs text-purple font-semibold line-clamp-2'>{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TeamComponent;