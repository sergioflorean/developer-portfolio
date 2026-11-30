import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const About = () => {
  return (
    <Box component="section" id="about" aria-labelledby="about-title">
      <Stack spacing={2} sx={{ maxWidth: "65ch" }}>
        <Typography
          id="about-title"
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          About
        </Typography>
        <Typography color="text.secondary">
          I work at Tata Consultancy Services as an L2 Application Engineer
          supporting Walgreens Pharmacy. I automate tests with Java and Selenium
          WebDriver and troubleshoot production issues by analyzing logs and
          querying Oracle and DB2 databases with SQL.
        </Typography>

        <Typography color="text.secondary">
          I bring that experience to full-stack web development with React,
          TypeScript, and Node.js, where I trace issues across the user
          interface, API, and database.
        </Typography>
      </Stack>
    </Box>
  );
};

export default About;
