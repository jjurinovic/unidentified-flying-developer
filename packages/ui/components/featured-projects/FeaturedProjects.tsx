import { ProjectCard, type ProjectCardProps } from "./project-card/ProjectCard";
import styles from "./FeaturedProjects.module.scss";

export interface FeaturedProjectsProps {
    title?: string;
    projects: ProjectCardProps[];
}

const sizesFor = (index: number, count: number) => {
    if (count === 1) {
        return "100vw";
    }
    return index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw";
};

export const FeaturedProjects = ({ title, projects }: FeaturedProjectsProps) => (
    <section className={styles.featuredProjects}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <div className={styles.grid}>
            {projects.map((project, index) => (
                <ProjectCard
                    key={project.title}
                    {...project}
                    sizes={sizesFor(index, projects.length)}
                />
            ))}
        </div>
    </section>
);
