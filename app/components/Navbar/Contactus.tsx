"use client"
import Link from 'next/link';

const Contactusform = () => {
    return (
        <>
            <div className=" inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto md:ml-6 sm:pr-0">
                <Link href={'/contact'}>
                    <button type="button" className='hidden lg:block justify-end text-xl font-semibold bg-purple text-white py-4 px-6 lg:px-12 rounded-full hover:bg-brightpurple transition-all'>
                        Contact Us
                    </button>
                </Link>
            </div>

            <div style={{display: 'none'}}></div>
        </>
    );
}

export default Contactusform;
