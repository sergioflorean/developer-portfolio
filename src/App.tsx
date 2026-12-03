import { useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Link as RouterLink, useLocation } from "react-router";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";

const App = () => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <Box id="top" sx={{ minHeight: "100vh" }}>
      <Box component="header" sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
            }}
          >
            <Link
              component={RouterLink}
              to="#top"
              color="text.primary"
              underline="hover"
              sx={{ fontWeight: 600 }}
            >
              Sergio Floreán Chávez
            </Link>

            <Stack
              component="nav"
              aria-label="Main navigation"
              direction="row"
              spacing={2}
              useFlexGap
              sx={{ alignItems: "center", flexWrap: "wrap" }}
            >
              <Link
                href="mailto:sergioflorean10@gmail.com"
                variant="body2"
                color="text.secondary"
                underline="hover"
                sx={{ fontWeight: 400 }}
              >
                sergioflorean10@gmail.com
              </Link>
              <Link component={RouterLink} to="#about" underline="hover">
                About
              </Link>
              <Link component={RouterLink} to="#skills" underline="hover">
                Skills
              </Link>
              <Link component={RouterLink} to="#projects" underline="hover">
                Projects
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container component="main" maxWidth="xl" sx={{ py: { xs: 5, md: 8 } }}>
        <Stack spacing={{ xs: 6, md: 8 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "1.1fr 1fr" },
              gap: { xs: 6, lg: 8 },
              alignItems: "center",
            }}
          >
            <Hero />
            <About />
          </Box>

          <Skills />
          <Projects />
          <Experience />
          <Education />
        </Stack>
      </Container>
    </Box>
  );
};

export default App;
