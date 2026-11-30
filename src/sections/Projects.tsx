import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { projects } from "../data/projects";
import ExternalLinkButton from "../components/ExternalLinkButton";

const Projects = () => {
  return (
    <Box component="section" id="projects" aria-labelledby="projects-title">
      <Stack spacing={3}>
        <Typography
          id="projects-title"
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          Selected Projects
        </Typography>

        {projects.map((project) => (
          <Box
            key={project.name}
            component="article"
            sx={{ borderTop: 1, borderColor: "divider", pt: 3 }}
          >
            <Stack spacing={1.5} sx={{ maxWidth: "70ch" }}>
              <Typography component="h3" variant="h5" sx={{ fontWeight: 600 }}>
                {project.name}
              </Typography>
              {project.status && (
                <Typography
                  variant="body2"
                  color="primary.main"
                  sx={{ fontWeight: 600 }}
                >
                  {project.status}
                </Typography>
              )}

              <Typography color="text.secondary">
                {project.description}
              </Typography>

              <Typography color="text.secondary">
                {project.contribution}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {project.technologies.join(" · ")}
              </Typography>

              <Stack direction="row" spacing={1.5}>
                {project.liveUrl && (
                  <ExternalLinkButton href={project.liveUrl}>
                    Live demo
                  </ExternalLinkButton>
                )}
                <ExternalLinkButton href={project.repositoryUrl} variant="text">
                  View code
                </ExternalLinkButton>
              </Stack>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default Projects;
