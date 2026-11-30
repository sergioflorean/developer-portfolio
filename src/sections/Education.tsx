import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const Education = () => {
  return (
    <Box component="section" id="education" aria-labelledby="education-title">
      <Stack spacing={2}>
        <Typography
          id="education-title"
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          Education
        </Typography>

        <Box>
          <Typography component="h3" variant="h6" sx={{ fontWeight: 600 }}>
            TripleTen
          </Typography>
          <Typography color="text.secondary">
            Software Engineering Program · 2026
          </Typography>
        </Box>

        <Box>
          <Typography component="h3" variant="h6" sx={{ fontWeight: 600 }}>
            Tecnológico de Monterrey, Guadalajara
          </Typography>
          <Typography color="text.secondary">
            Mechatronics Engineering · 2013–2019
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export default Education;
