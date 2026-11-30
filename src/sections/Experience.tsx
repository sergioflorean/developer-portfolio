import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const Experience = () => {
  return (
    <Box component="section" id="experience" aria-labelledby="experience-title">
      <Stack spacing={2} sx={{ maxWidth: "70ch" }}>
        <Typography
          id="experience-title"
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          Experience
        </Typography>

        <Box component="article">
          <Typography component="h3" variant="h6" sx={{ fontWeight: 600 }}>
            L2 Application Engineer — Walgreens Pharmacy
          </Typography>

          <Typography color="text.secondary">
            Tata Consultancy Services
          </Typography>

          <Typography variant="body2" color="text.secondary">
            April 2020 – Present
          </Typography>

          <Box component="ul" sx={{ mt: 2, mb: 0, pl: 2.5 }}>
            <Typography component="li" color="text.secondary" sx={{ mb: 1 }}>
              Automate application tests using Java and Selenium WebDriver.
            </Typography>

            <Typography component="li" color="text.secondary" sx={{ mb: 1 }}>
              Investigate production issues by analyzing application logs and
              querying Oracle and DB2 databases with SQL to identify root
              causes.
            </Typography>

            <Typography component="li" color="text.secondary">
              Collaborate with engineering and business teams in English to
              diagnose incidents and communicate findings.
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default Experience;
