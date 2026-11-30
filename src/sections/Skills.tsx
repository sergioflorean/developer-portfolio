import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { skillGroups } from "../data/skills";

const Skills = () => {
  return (
    <Box component="section" id="skills" aria-labelledby="skills-title">
      <Stack spacing={3}>
        <Typography
          id="skills-title"
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          Skills
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
          }}
        >
          {skillGroups.map(({ title, skills }) => (
            <Stack key={title} spacing={1.5}>
              <Typography component="h3" variant="h6" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>

              <Box
                component="ul"
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  listStyle: "none",
                  m: 0,
                  p: 0,
                }}
              >
                {skills.map((skill) => (
                  <Typography
                    key={skill}
                    component="li"
                    variant="body2"
                    sx={{
                      px: 1.25,
                      py: 0.5,
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    {skill}
                  </Typography>
                ))}
              </Box>
            </Stack>
          ))}
        </Box>
      </Stack>
    </Box>
  );
};

export default Skills;
