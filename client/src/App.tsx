import InfiniteGrid from "./components/ui/the-infinite-grid";
import { FeaturedProjects } from "./components/ui/featured-projects";
import { TechStack } from "./components/ui/tech-stack";
import { ExperienceTimeline } from "./components/ui/experience-timeline";


function App() {
    return (
        <div className="min-h-screen bg-black">
            <InfiniteGrid />
            <FeaturedProjects />

            <div className="relative z-10 bg-white">
                <TechStack />
                <ExperienceTimeline />
            </div>
        </div >
    );
}

export default App;
