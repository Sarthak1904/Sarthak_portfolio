import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
    { id: "01", name: "Project name will go here", tag: "Geospatial" },
    { id: "02", name: "Project name will go here", tag: "Geospatial" },
    { id: "03", name: "Project name will go here", tag: "Geospatial" },
    { id: "04", name: "Project name will go here", tag: "Geospatial" },
    { id: "05", name: "Project name will go here", tag: "Geospatial" },
    { id: "06", name: "Project name will go here", tag: "Geospatial" },
];

export function FeaturedProjects() {
    return (
        <section className="w-full bg-black py-24 px-6 md:px-12 text-white">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Section Header */}
                <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-widest pl-2">
                    Featured Projects
                </h2>

                {/* Project List */}
                <div className="flex flex-col border-t border-neutral-800">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex items-center justify-between py-12 border-b border-neutral-800 cursor-pointer hover:bg-neutral-900/30 transition-colors px-2"
                        >
                            <div className="flex items-center gap-8 md:gap-16">
                                <span className="text-xl md:text-2xl text-neutral-500 group-hover:text-neutral-300 transition-colors">
                                    {project.id}
                                </span>
                                <div className="flex items-baseline gap-4">
                                    <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-neutral-200 group-hover:text-white transition-colors">
                                        {project.name}
                                    </h2>
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-neutral-800 text-neutral-400 text-[10px] font-bold uppercase tracking-wider border border-neutral-700">
                                        {project.tag}
                                    </span>
                                </div>
                            </div>

                            <div className="ml-4">
                                <ArrowRight className="w-10 h-20 md:w-8 md:h-8 text-neutral-500 group-hover:text-white transition-all duration-300 -rotate-45 group-hover:rotate-0" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
