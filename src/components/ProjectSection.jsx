import ProjectCard from "./ProjectCard";
import IndustrialPredictionImage from "../assets/images/IndustrialPrediction.png";
import ChatCoachImage from "../assets/images/ChatCoach.jpg";
import NowNewsImage from "../assets/images/NowNews.png";
import WhereAmiImage from "../assets/images/WhereAmI.jpg";

export default function ProjectsSection() {
  const projects = [
    { title: "Industrial Workload Predictor", image: IndustrialPredictionImage, link: "/project/IndustrialPrediction" },
    { title: "Now News", image: NowNewsImage, link: "/project/NowNews" },
    { title: "Chat Coach", image: ChatCoachImage, link: "/project/ChatCoachLogin" },
    { title: "Where am I?", image: WhereAmiImage, link: "/project/WhereAmI" }
  ];

  return (
    <section id="proyectos" className="container mx-auto px-4 py-20">
    <h2 className="text-3xl font-bold mb-12 text-center text-gray-100">
      Some of my  Projects
    </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        {projects.map((p, idx) => (
          <ProjectCard key={idx} {...p} />
        ))}
      </div>
    </section>
  );
}
