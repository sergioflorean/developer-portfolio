import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import ExternalLinkButton from "../components/ExternalLinkButton";

const Hero = () => {
  return (
    <Box component="section" aria-labelledby="hero-title">
      <Stack spacing={2}>
        <Typography
          id="hero-title"
          component="h1"
          sx={{
            fontSize: { xs: "2.5rem", md: "4rem" },
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
          }}
        >
          Sergio Floreán Chávez
        </Typography>

        <Typography component="p" variant="h5" sx={{ fontWeight: 600 }}>
          Full-Stack Developer
        </Typography>

        <Typography color="primary.main" sx={{ fontWeight: 600 }}>
          React · TypeScript · Node.js
        </Typography>

        <Typography color="text.secondary" sx={{ maxWidth: "55ch" }}>
          I build full-stack web applications and bring experience in
          troubleshooting production systems and automating tests with Java and
          Selenium.
        </Typography>
      </Stack>

      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={{ mt: 3, flexWrap: "wrap" }}
      >
        <Button component={RouterLink} to="#projects" variant="contained">
          Projects
        </Button>

        <ExternalLinkButton href="https://github.com/sergioflorean">
          GitHub
        </ExternalLinkButton>

        <ExternalLinkButton href="https://www.linkedin.com/in/sergio-flore%C3%A1n-ch%C3%A1vez-48aa01198">
          LinkedIn
        </ExternalLinkButton>
        <ExternalLinkButton
          href={`${import.meta.env.BASE_URL}Sergio_Florean_Chavez_CV.pdf`}
        >
          CV
        </ExternalLinkButton>
      </Stack>
    </Box>
  );
};

export default Hero;
