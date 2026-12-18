import ProjectsExplorer from "@/components/parts/ProjectsExplorer";
import { Section, SectionHeading } from "@/components/parts/Section";
import { PROJECT_CATEGORIES, getProjects } from "@/data/projects";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Section id="proyek">
      <ProjectsExplorer
        projects={projects}
        categories={PROJECT_CATEGORIES}
        heading={
          <SectionHeading sectionId="proyek" eyebrow="Portofolio Proyek" title="Jejak karya di lapangan." />
        }
      />
    </Section>
  );
}
