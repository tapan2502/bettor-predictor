"use client"

import { Box, Typography, Button } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"

function Pricing() {
  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 6, md: 10 },
        px: 2,
        background: "#010b18", // Very dark blue/black background
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "900px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Main heading */}
        <Typography
          variant="h1"
          align="center"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            color: "#00BFFF", // Bright cyan blue
            textTransform: "uppercase",
            letterSpacing: "0.02em",
            mb: 2,
            textShadow: "0 0 10px rgba(0,191,255,0.3)",
          }}
        >
          Tailor Your Experience
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h5"
          align="center"
          sx={{
            mb: 8,
            color: "#00BFFF", // Cyan blue
            fontWeight: 400,
            textShadow: "0 0 8px rgba(0,191,255,0.2)",
          }}
        >
          Discover the perfect plan tailored to your needs.
        </Typography>

        {/* Pricing cards container */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            width: "100%",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* "Save 56%" annotation with arrow */}
          <Box
            sx={{
              position: "absolute",
              top: -35,
              left: { xs: "50%", md: "25%" },
              transform: { xs: "translateX(-50%)", md: "translateX(0)" },
              zIndex: 2,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: 120,
                height: 40,
              }}
            >
              <Box
                component="svg"
                viewBox="0 0 120 40"
                sx={{
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  top: 0,
                  left: 0,
                }}
              >
                <path d="M10,20 C30,5 90,5 110,20" fill="none" stroke="#00BFFF" strokeWidth="1" strokeDasharray="2 2" />
                <polygon points="10,20 15,15 15,25" fill="#00BFFF" />
              </Box>
              <Typography
                sx={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  fontStyle: "italic",
                  color: "white",
                  fontSize: "1.1rem",
                  fontFamily: "cursive",
                }}
              >
                Save 56%
              </Typography>
            </Box>
          </Box>

          {/* Monthly Plan */}
          <Box
            sx={{
              width: { xs: "100%", md: "48%" },
              borderRadius: 2,
              overflow: "hidden",
              background: "#001a33", // Dark blue background
              border: "1px solid #00BFFF",
              boxShadow: "0 0 15px rgba(0,191,255,0.2)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Limited Time Tag */}
            <Box
              sx={{
                bgcolor: "#00BFFF",
                color: "#000",
                py: 0.5,
                px: 2,
                fontWeight: "bold",
                width: "fit-content",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Limited Time
            </Box>

            <Box sx={{ p: 4, display: "flex", flexDirection: "column", height: "100%" }}>
              <Typography variant="h4" component="h2" sx={{ mb: 3, fontWeight: "bold", color: "white" }}>
                Monthly Plan
              </Typography>

              <Box sx={{ display: "flex", alignItems: "baseline", mb: 1 }}>
                <Typography
                  variant="h1"
                  component="span"
                  sx={{
                    fontWeight: "bold",
                    color: "#00BFFF",
                    lineHeight: 1,
                    fontSize: { xs: "3.5rem", md: "4rem" },
                    textShadow: "0 0 10px rgba(0,191,255,0.3)",
                  }}
                >
                  $21.99
                </Typography>
                <Typography component="span" sx={{ ml: 1, color: "#00BFFF", fontSize: "1.2rem" }}>
                  /mo
                </Typography>
              </Box>

              <Typography variant="body1" sx={{ mb: 3, color: "#00BFFF" }}>
                Previous Price{" "}
                <Box component="span" sx={{ textDecoration: "line-through" }}>
                  $49.99
                </Box>
              </Typography>

              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "white" }}>
                What do I get?
              </Typography>

              <Box sx={{ mb: 4 }}>
                {["AI-Driven Predictions", "Advanced Analytics", "Exclusive Strategies", "Daily Expert Tips"].map(
                  (feature, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          bgcolor: "#00BFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mr: 1.5,
                          boxShadow: "0 0 5px rgba(0,191,255,0.5)",
                        }}
                      >
                        <Box component="svg" viewBox="0 0 24 24" sx={{ width: 14, height: 14, color: "#001a33" }}>
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" />
                        </Box>
                      </Box>
                      <Typography variant="body1" sx={{ color: "#00BFFF" }}>
                        {feature}
                      </Typography>
                    </Box>
                  ),
                )}
              </Box>

              <Box sx={{ mt: "auto" }}>
                <Button
                  variant="contained"
                  fullWidth
                  component={RouterLink}
                  to="/register"
                  sx={{
                    py: 1.5,
                    fontWeight: "bold",
                    borderRadius: 2,
                    bgcolor: "#003366",
                    color: "#00BFFF",
                    border: "1px solid #00BFFF",
                    boxShadow: "0 0 10px rgba(0,191,255,0.2)",
                    "&:hover": {
                      bgcolor: "#004080",
                      boxShadow: "0 0 15px rgba(0,191,255,0.3)",
                    },
                    textTransform: "none",
                    fontSize: "1.1rem",
                  }}
                >
                  Smachi nce
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Annual Plan */}
          <Box
            sx={{
              width: { xs: "100%", md: "48%" },
              borderRadius: 2,
              overflow: "hidden",
              background: "#00334d", // Teal/dark cyan background
              border: "1px solid #00BFFF",
              boxShadow: "0 0 15px rgba(0,191,255,0.2)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ p: 4, display: "flex", flexDirection: "column", height: "100%" }}>
              <Typography variant="h4" component="h2" sx={{ mb: 3, fontWeight: "bold", color: "white" }}>
                Annual Plan
              </Typography>

              <Box sx={{ display: "flex", alignItems: "baseline", mb: 1 }}>
                <Typography
                  variant="h1"
                  component="span"
                  sx={{
                    fontWeight: "bold",
                    color: "#00BFFF",
                    lineHeight: 1,
                    fontSize: { xs: "3.5rem", md: "4rem" },
                    textShadow: "0 0 10px rgba(0,191,255,0.3)",
                  }}
                >
                  $13.19
                </Typography>
                <Typography component="span" sx={{ ml: 1, color: "#00BFFF", fontSize: "1.2rem" }}>
                  /mo
                </Typography>
              </Box>

              <Typography variant="body1" sx={{ mb: 3, color: "#00BFFF" }}>
                $158.28 Billed Annually
              </Typography>

              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "white" }}>
                What do I get?
              </Typography>

              <Box sx={{ mb: 4 }}>
                {["AI-Driven Predictions", "Advanced Analytics", "Exclusive Strategies", "Daily Expert Tips"].map(
                  (feature, index) => (
                    <Box key={index} sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          bgcolor: "#00BFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mr: 1.5,
                          boxShadow: "0 0 5px rgba(0,191,255,0.5)",
                        }}
                      >
                        <Box component="svg" viewBox="0 0 24 24" sx={{ width: 14, height: 14, color: "#00334d" }}>
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" />
                        </Box>
                      </Box>
                      <Typography variant="body1" sx={{ color: "#00BFFF" }}>
                        {feature}
                      </Typography>
                    </Box>
                  ),
                )}
              </Box>

              <Box sx={{ mt: "auto" }}>
                <Button
                  variant="contained"
                  fullWidth
                  component={RouterLink}
                  to="/register"
                  sx={{
                    py: 1.5,
                    fontWeight: "bold",
                    borderRadius: 2,
                    bgcolor: "#00BFFF",
                    color: "#00334d",
                    boxShadow: "0 0 10px rgba(0,191,255,0.3)",
                    "&:hover": {
                      bgcolor: "#33ccff",
                      boxShadow: "0 0 15px rgba(0,191,255,0.4)",
                    },
                    textTransform: "none",
                    fontSize: "1.1rem",
                  }}
                >
                  Annual Plan
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Pricing

