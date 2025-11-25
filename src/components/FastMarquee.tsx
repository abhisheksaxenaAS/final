import Marquee from "react-fast-marquee";

const FastMarqueeBar = () => {
    return (
        <div className="fixed top-[calc(12px+64px)] left-0 right-0 z-40 bg-gradient-primary text-white py-2 shadow-md mt-10">
            <Marquee speed={90} gradient={false}>
                <span className="mx-6 text-sm md:text-base font-medium tracking-wide">•
                    Hire Recruiters on Contract
                </span>
                <span className="mx-6 text-sm md:text-base font-medium tracking-wide">•
                    Java Developers
                </span>
                <span className="mx-6 text-sm md:text-base font-medium tracking-wide">•
                    .NET Developers
                </span>
                <span className="mx-6 text-sm md:text-base font-medium tracking-wide">•
                    QA Engineers
                </span>

            </Marquee>
        </div>
    );
};

export default FastMarqueeBar;
