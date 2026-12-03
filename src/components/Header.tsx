import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Link as RouterLink } from "react-router";

const Header = () => {
  return (
    // Pega aquí el Box completo que tiene component="header".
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
  );
};

export default Header;
