"use client"
import { Box, Typography, Container, Button, useTheme, alpha } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"

function HomeFAQs() {
  const theme = useTheme()

  return (
    <Box
      sx={{
        py: 10,
        width: "100vw",
        backgroundColor: "#050e14", // Darker background to match image
        position: "relative",
      }}
    >
      {/* Background circuit pattern */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.05,
          backgroundImage: "radial-gradient(circle at 20% 30%, rgba(0, 191, 255, 0.4) 0%, transparent 40%)",
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Main heading */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "3.5rem", md: "5rem" },
            fontWeight: 800,
            color: "#00BFFF",
            mb: { xs: 6, md: 8 },
          }}
        >
          Questions
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 6, md: 10 },
          }}
        >
          {/* Left column */}
          <Box sx={{ flex: 1 }}>
            {/* Question 1 */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h4"
                sx={{
                  color: "#00BFFF",
                  fontWeight: 600,
                  mb: 2,
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                }}
              >
                How do your AI-powered picks work?
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "white",
                  lineHeight: 1.7,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                Our AI analyzes thousands of data points, including team performance, player statistics, historical
                trends, and betting odds to generate high probability picks. Our expert sports traders fine fine-tune to
                ensure maximum accuracy.
              </Typography>
            </Box>

            {/* Question 2 */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h4"
                sx={{
                  color: "#00BFFF",
                  fontWeight: 600,
                  mb: 2,
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                }}
              >
                What sports do you cover?
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "white",
                  lineHeight: 1.7,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                We provide expert picks for major sports leagues including football, basketball (NBA), American football
                (NFL), tennis, and more. We're always expanding our coverage based on demand!
              </Typography>
            </Box>

            {/* Support section */}
            <Box sx={{ mt: 8 }}>
              <Typography
                variant="h5"
                sx={{
                  color: "white",
                  fontWeight: 500,
                  mb: 2,
                }}
              >
                Feel free to reach out to{" "}
                <Box component="span" sx={{ color: "#00BFFF" }}>
                  support
                </Box>
              </Typography>
            </Box>
          </Box>

          {/* Right column */}
          <Box sx={{ flex: 1 }}>
            {/* Question 3 */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h4"
                sx={{
                  color: "#00BFFF",
                  fontWeight: 600,
                  mb: 2,
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                }}
              >
                Can I see past results of your picks?
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "white",
                  lineHeight: 1.7,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                Yes! We believe in full transparency: we provide access to our past picks and results. Can easily check
                how ai and pro traders have performed over time.
              </Typography>
            </Box>

            {/* Question 4 */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h4"
                sx={{
                  color: "#00BFFF",
                  fontWeight: 600,
                  mb: 2,
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                }}
              >
                What do I get when I subscribe?
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "white",
                  lineHeight: 1.7,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                When use subscriber: you get exclusive access to AI powered betting picks, expert analysis, in-depth
                match previews to help you make bets, real-time updates, betting strategies, and insider insights to
                maximize your winning potential.
              </Typography>
            </Box>

            {/* Get in Touch button */}
            <Box sx={{ mt: 8, display: "flex", justifyContent: "flex-end" }}>
              <Button
                component={RouterLink}
                to="/contact"
                variant="outlined"
                sx={{
                  color: "#00BFFF",
                  borderColor: "#00BFFF",
                  borderRadius: 2,
                  px: 4,
                  py: 1,
                  "&:hover": {
                    borderColor: alpha("#00BFFF", 0.8),
                    backgroundColor: alpha("#00BFFF", 0.05),
                  },
                }}
              >
                Get in Touch
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default HomeFAQs

