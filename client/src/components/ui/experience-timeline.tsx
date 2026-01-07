
const experiences = [
    {
        company: "GAMESKRAFT",
        role: "Motion Design Intern",
        date: "JUN 2025 - OCT 2025",
    },
    {
        company: "UNCOMMONS SENSEFILMS",
        role: "Motion Designer, Illustrator",
        date: "FEB 2022 - FEB 2023",
    },
    {
        company: "FOUNTAINHEAD STUDIOS",
        role: "Motion Designer, Illustrator",
        date: "APR 2022 - AUG 2022",
    },
];

export function ExperienceTimeline() {
    return (
        <section className="bg-white py-24 min-h-screen flex flex-col justify-center relative overflow-hidden">
            {/* Background pattern (dots) */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-center text-black mb-24">Working Experience</h2>

                <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-start justify-center max-w-6xl mx-auto">
                    {/* Left Column: Image */}
                    <div className="w-full md:w-5/12 flex justify-center md:justify-end">
                        <div className="relative">
                            {/* Polaroid Frame */}
                            <div className="bg-white p-4 shadow-2xl rotate-[-6deg] max-w-sm w-full transition-transform hover:rotate-0 duration-500 ease-out z-10 relative">
                                <div className="bg-gray-100 aspect-[4/5] w-full mb-6 overflow-hidden border border-gray-200">
                                    <img
                                        src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop"
                                        alt="Work Illustration"
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                <div className="text-center">
                                    <p className="italic text-gray-800 text-xl leading-relaxed">
                                        Noor -e - nama <br />
                                        <span className="text-sm font-sans text-gray-500 not-italic uppercase tracking-widest text-[0.65rem] mt-1 block opacity-80">Goes to work</span>
                                    </p>
                                </div>
                            </div>

                            {/* Decorative background blur behind image */}
                            <div className="absolute top-10 left-0 w-full h-full bg-orange-200/30 blur-3xl -z-10 rounded-full scale-150 mix-blend-multiply"></div>
                        </div>
                    </div>

                    {/* Right Column: List */}
                    <div className="w-full md:w-7/12 flex flex-col pt-8">
                        {experiences.map((exp, index) => (
                            <div key={index} className="group flex flex-col gap-3 border-b border-gray-100 pb-12 mb-12 last:border-0 last:mb-0 last:pb-0">
                                <div className="flex justify-between items-center">
                                    <span className="text-orange-400 font-bold tracking-widest text-xs uppercase">{exp.company}</span>
                                    <span className="text-gray-200 group-hover:text-gray-400 transition-colors font-medium text-xs tracking-widest hidden md:block uppercase">{exp.date}</span>
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold text-black group-hover:text-orange-900 transition-colors cursor-default leading-tight">
                                    {exp.role}
                                </h3>
                                <span className="text-gray-300 font-medium text-xs tracking-widest md:hidden block mt-2 uppercase">{exp.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
