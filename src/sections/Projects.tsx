import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ExternalLinkButton from "../components/ExternalLinkButton";
import { projects } from "../data/projects";

const projectImages: Record<string, { src: string; alt: string }> = {
  GearVault: {
    src: "gearvault.webp",
    alt: "GearVault explore page showing guitars and pedals",
  },
  "ANDARE: Pasta Rush": {
    src: "andare.webp",
    alt: "ANDARE: Pasta Rush gameplay with enemies and a player",
  },
  "Quiz Flags": {
    src: "quiz-flags.webp",
    alt: "Quiz Flags logo",
  },
};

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

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: 3,
          }}
        >
          {projects.map((project) => {
            const image = projectImages[project.name];

            return (
              <Card
                key={project.name}
                component="article"
                variant="outlined"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  borderRadius: 3,
                }}
              >
                {image && (
                  <Box
                    sx={{
                      height: 240,
                      backgroundColor: "#111a30",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      component="img"
                      src={`${import.meta.env.BASE_URL}images/${image.src}`}
                      alt={image.alt}
                      sx={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit:
                          project.name === "ANDARE: Pasta Rush"
                            ? "contain"
                            : "cover",
                        objectPosition: "center top",
                      }}
                    />
                  </Box>
                )}

                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                    gap: 1.5,
                    p: 3,
                  }}
                >
                  <Typography
                    component="h3"
                    variant="h5"
                    sx={{ fontWeight: 600 }}
                  >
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

                  <Typography
                    variant="body2"
                    color="primary.main"
                    sx={{
                      fontFamily: '"Courier New", monospace',
                      fontWeight: 600,
                      lineHeight: 1.7,
                    }}
                  >
                    {project.technologies.join(" · ")}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1.5}
                    useFlexGap
                    sx={{ mt: "auto", pt: 1, flexWrap: "wrap" }}
                  >
                    {project.liveUrl && (
                      <ExternalLinkButton href={project.liveUrl}>
                        Live demo
                      </ExternalLinkButton>
                    )}

                    <ExternalLinkButton
                      href={project.repositoryUrl}
                      variant="text"
                    >
                      View code
                    </ExternalLinkButton>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Stack>
    </Box>
  );
};

export default Projects;
