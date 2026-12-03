import { useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { useLocation } from "react-router";

import Header from "./components/Header";
import About from "./sections/About";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

const App = () => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <Box id="top" sx={{ minHeight: "100vh" }}>
      <Header />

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
