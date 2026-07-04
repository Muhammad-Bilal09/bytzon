import Image from "next/image";

const index = () => {
    return (
        <div className='mx-auto max-w-7xl sm:py-4 lg:px-8 m-16'>
            <h2 className="text-4xl sm:text-65xl font-bold text-center">Our team believes you deserve <br /> only the best.</h2>
            <h3 className="text-2xl font-medium text-center pt-10 opacity-50">At GenSols Technologies LLC, our diverse team of developers, designers, and innovators <br /> collaborate to deliver exceptional software solutions that exceed expectations.</h3>
            <div className='grid grid-cols-1 my-16'>
                <Image src="/images/team/teamimg.png" alt="GenSols Technologies - Expert Software Development Team" height={684} width={1296} className="rounded-2xl shadow-2xl mx-auto" />
            </div>
        </div>
    )
}

export default index;
