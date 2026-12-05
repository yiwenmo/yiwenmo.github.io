import ProjectCard from "@/components/ProjectCard";
import Carousel from "@/components/Carousel";
import SectionHeading from "@/components/SectionHeading";

export default function Portfolio() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading dark>Projects</SectionHeading>

        <Carousel>
          <ProjectCard
            tag="GeoAI"
            title="Arcade detection"
            image="Arcade_api.webp"
            link="https://gcn.sgis.tw/"
            description="A GeoAI tool for detecting arcades using bi-directed graph of spatial relationships"
          />
          <ProjectCard
            tag="Web GIS · Team project"
            title="ASU Gap Map"
            image="asu_gap_map.webp"
            imagePosition="center"
            link="https://yiwenmo.github.io/ASU_gap_map/web/about.html"
            description="A class project (team) that lists ASU Tempe campus events you can walk to in the gap between two classes"
          />
          <ProjectCard
            tag="Tool"
            title="kmlkmz2geojson"
            image="kmlkmz2geojson.webp"
            imagePosition="top left"
            link="https://kmlkmz2geojson.sgis.tw/"
            description="A simple online converter for KML/KMZ to GeoJSON"
          />
          <ProjectCard
            tag="Interview"
            title="中央研究院 - 研之有物專訪"
            image="arcade_interview.webp"
            link="https://research.sinica.edu.tw/arcade_ai/"
            description="AI 怎麼看懂騎樓空間？為遮風避雨的步行路線鋪路"
          />
        </Carousel>
      </div>
    </section>
  );
}
