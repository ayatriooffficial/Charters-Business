import React from 'react'

const Contact = () => {
    return (<>

        <div className="text-center mb-8">
            <div
                className="inline-flex items-center bg-[#B30437] text-white px-4 py-2 rounded-full text-xs font-medium mb-4"
                role="status"
            >
                <span>Get Started</span>
            </div>
            <p
                className="text-xs font-semibold text-[#B30437] tracking-wider mb-2"
                role="text"
            >
                READY TO BEGIN?
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light leading-tight text-black">
                Its time to get{" "}
                <span className="italic text-[#B30437]">
                    out there
                </span>
                .
            </h2>
        </div>

        <div className="space-y-4">
            <div className="bg-[#0f2922] text-white p-6 md:p-8 relative h-28 md:h-36">
                <div className="absolute top-4 right-4">
                    <img src="/Charters-icon/Cancel.svg" alt="" width={12} height={12} className="w-4 h-4" />
                </div>
                <div className="flex flex-col justify-center h-full">
                    <p className="text-sm mb-1">Write to Us</p>
                    <p className="text-base font-bold">info@chartersunion.com</p>
                </div>
            </div>

            <div className="bg-[#B30437] text-white p-6 md:p-8 relative h-28 md:h-36">
                <div className="absolute top-4 right-4">
                    <img src="/Charters-icon/Cancel.svg" alt="" width={12} height={12} className="w-4 h-4" />
                </div>
                <div className="flex flex-col justify-center h-full">
                    <p className="text-base font-bold leading-tight">
                        Schedule a call with our
                        <br />
                        Admissions Counsellor
                    </p>
                </div>
            </div>
        </div></>
    )
}

export default Contact
