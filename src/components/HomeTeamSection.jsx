"use client"

import { useState } from "react"
import { Box, Typography, Container, useTheme } from "@mui/material"

function HomeTeamSection() {
  const theme = useTheme()
  const [selectedTrader, setSelectedTrader] = useState(0) // Default to first trader

  // Trader data
  const traders = [
    {
      id: 0,
      name: "Malachi",
      image: "/images/trader1.png",
      since: "2017",
      winRate: "58%",
    },
    {
      id: 1,
      name: "Sarah",
      image: "/images/trader2.png",
      since: "2018",
      winRate: "62%",
    },
    {
      id: 2,
      name: "Marcus",
      image: "/images/trader3.png",
      since: "2016",
      winRate: "55%",
    },
    {
      id: 3,
      name: "James",
      image: "/images/trader4.png",
      since: "2019",
      winRate: "60%",
    },
    {
      id: 4,
      name: "Aisha",
      image: "/images/trader5.png",
      since: "2020",
      winRate: "59%",
    },
    {
      id: 5,
      name: "David",
      image: "/images/trader2.png",
      since: "2015",
      winRate: "64%",
    },
  ]

  // Handle trader selection
  const handleTraderClick = (traderId) => {
    setSelectedTrader(traderId)
  }

  return (
    <Box
      sx={{
        py: { xs: 12, md: 16 },
        width: "100vw",
        backgroundColor: "#050e14", // Darker than the default background
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow effects */}
      <Box
        sx={{
          position: "absolute",
          width: "40%",
          height: "40%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,191,255,0.05) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
          top: "20%",
          left: "30%",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              mb: 2,
            }}
          >
            MEET OUR TRADERS
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: "auto", fontWeight: 400 }}>
            They bring precision, passion and results.
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            position: "relative",
            mt: { xs: 8, md: 10 },
          }}
        >
          {/* Flow chart layout */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              maxWidth: 900,
              mx: "auto",
              height: { xs: 600, md: 700 },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* 1-Year Profit Box - Top */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: { xs: 240, md: 320 },
                height: { xs: 100, md: 120 },
                backgroundColor: "#0a1620",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 2,
                border: "1px solid rgba(0, 191, 255, 0.2)",
                boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                zIndex: 2,
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.3rem", md: "1.8rem" },
                  fontWeight: 700,
                  color: "white",
                  mb: 1,
                }}
              >
                1-Year Profit 2024
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  component="svg"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="#00BFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.5rem", md: "2rem" },
                    fontWeight: 700,
                    color: "#00BFFF",
                  }}
                >
                  +58.50u
                </Typography>
                <Box component="svg" viewBox="0 0 100 30" width="70" height="24" sx={{ ml: 1 }}>
                  <path
                    d="M0,15 L10,12 L20,18 L30,10 L40,15 L50,8 L60,12 L70,5 L80,10 L90,2 L100,5"
                    fill="none"
                    stroke="#00BFFF"
                    strokeWidth="2"
                  />
                </Box>
              </Box>
            </Box>

            {/* Connecting line from Profit to SHARP */}
            <Box
              sx={{
                position: "absolute",
                top: 120,
                left: "50%",
                height: 60,
                width: 2,
                transform: "translateX(-50%)",
                background: "linear-gradient(180deg, #00BFFF, rgba(0, 191, 255, 0.3))",
                boxShadow: "0 0 8px #00BFFF",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0, 191, 255, 0.4)",
                  filter: "blur(4px)",
                },
              }}
            />

            {/* Central SHARP element */}
            <Box
              sx={{
                position: "absolute",
                top: 180,
                left: "50%",
                transform: "translateX(-50%)",
                width: { xs: 180, md: 220 },
                height: { xs: 180, md: 220 },
                backgroundColor: "#0a1620",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(0, 191, 255, 0.2)",
                boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                zIndex: 2,
              }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  fontWeight: 800,
                  color: "white",
                  textAlign: "center",
                }}
              >
                SHARP
              </Typography>
            </Box>

            {/* AI Box - Left */}
            <Box
              sx={{
                position: "absolute",
                top: 230,
                left: { xs: 20, md: 40 },
                width: { xs: 140, md: 180 },
                height: { xs: 80, md: 100 },
                backgroundColor: "#0a1620",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                padding: 2,
                border: "1px solid rgba(0, 191, 255, 0.2)",
                boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                gap: 2,
                zIndex: 2,
              }}
            >
              <Box
                sx={{
                  width: { xs: 40, md: 50 },
                  height: { xs: 40, md: 50 },
                  borderRadius: "8px",
                  border: "2px solid white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <Box
                  component="svg"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                  <rect x="9" y="9" width="6" height="6"></rect>
                  <line x1="9" y1="2" x2="9" y2="4"></line>
                  <line x1="15" y1="2" x2="15" y2="4"></line>
                  <line x1="9" y1="20" x2="9" y2="22"></line>
                  <line x1="15" y1="20" x2="15" y2="22"></line>
                  <line x1="20" y1="9" x2="22" y2="9"></line>
                  <line x1="20" y1="15" x2="22" y2="15"></line>
                  <line x1="2" y1="9" x2="4" y2="9"></line>
                  <line x1="2" y1="15" x2="4" y2="15"></line>
                </Box>
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  fontWeight: 700,
                  color: "white",
                }}
              >
                AI
              </Typography>
            </Box>

            {/* Connecting line from AI to SHARP */}
            <Box
              sx={{
                position: "absolute",
                top: 270,
                left: { xs: 160, md: 220 },
                width: { xs: 60, md: 70 },
                height: 2,
                background: "linear-gradient(90deg, rgba(0, 191, 255, 0.3), #00BFFF)",
                boxShadow: "0 0 8px #00BFFF",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0, 191, 255, 0.4)",
                  filter: "blur(4px)",
                },
                zIndex: 1,
              }}
            />

            {/* 8+ Years Box - Right */}
            <Box
              sx={{
                position: "absolute",
                top: 230,
                right: { xs: 20, md: 40 },
                width: { xs: 180, md: 220 },
                height: { xs: 120, md: 140 },
                backgroundColor: "#0a1620",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 2,
                border: "1px solid rgba(0, 191, 255, 0.2)",
                boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                zIndex: 2,
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  fontWeight: 800,
                  color: "white",
                  textAlign: "center",
                  lineHeight: 1.3,
                }}
              >
                8+ years
                <br />
                of trader
                <br />
                expertise.
              </Typography>
            </Box>

            {/* Connecting line from SHARP to 8+ Years */}
            <Box
              sx={{
                position: "absolute",
                top: 270,
                right: { xs: 200, md: 260 },
                width: { xs: 60, md: 70 },
                height: 2,
                background: "linear-gradient(90deg, #00BFFF, rgba(0, 191, 255, 0.3))",
                boxShadow: "0 0 8px #00BFFF",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0, 191, 255, 0.4)",
                  filter: "blur(4px)",
                },
                zIndex: 1,
              }}
            />

            {/* Connecting line from SHARP to Traders */}
            <Box
              sx={{
                position: "absolute",
                top: 400,
                left: "50%",
                height: 60,
                width: 2,
                transform: "translateX(-50%)",
                background: "linear-gradient(180deg, rgba(0, 191, 255, 0.3), #00BFFF)",
                boxShadow: "0 0 8px #00BFFF",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0, 191, 255, 0.4)",
                  filter: "blur(4px)",
                },
                zIndex: 1,
              }}
            />

            {/* Trader Avatars Row */}
            <Box
              sx={{
                position: "absolute",
                top: 460,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                justifyContent: "center",
                gap: { xs: 2, md: 3 },
                flexWrap: "nowrap",
                zIndex: 2,
              }}
            >
              {traders.map((trader) => (
                <Box
                  key={trader.id}
                  onClick={() => handleTraderClick(trader.id)}
                  sx={{
                    width: { xs: 55, md: 70 },
                    height: { xs: 55, md: 70 },
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: `2px solid ${selectedTrader === trader.id ? "#ffffff" : "#00BFFF"}`,
                    boxShadow: `0 0 15px ${selectedTrader === trader.id ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 191, 255, 0.5)"}`,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    transform: selectedTrader === trader.id ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  <Box
                    component="img"
                    src={trader.image}
                    alt={`Trader ${trader.name}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              ))}
            </Box>

            {/* Featured Trader and Info Boxes */}
            <Box
              sx={{
                position: "absolute",
                top: 560,
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: { xs: 2, md: 4 },
                zIndex: 2,
              }}
            >
              {/* Trader Name Box - Left */}
              <Box
                sx={{
                  width: { xs: 180, md: 220 },
                  height: { xs: 140, md: 160 },
                  backgroundColor: "#0a1620",
                  borderRadius: "12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  padding: 2,
                  border: "1px solid rgba(0, 191, 255, 0.2)",
                  boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: "1.4rem", md: "1.8rem" },
                    fontWeight: 700,
                    color: "white",
                    mb: 1,
                  }}
                >
                  {traders[selectedTrader].name}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    color: "white",
                    mb: 0.5,
                  }}
                >
                  Trader Since:
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.4rem", md: "1.8rem" },
                    fontWeight: 700,
                    color: "white",
                    mb: 0.5,
                  }}
                >
                  {traders[selectedTrader].since}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: "0.9rem", md: "1rem" },
                      color: "white",
                    }}
                  >
                    Win Rate:
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {traders[selectedTrader].winRate}
                  </Typography>
                </Box>
              </Box>

              {/* Featured Trader Avatar - Center */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 90, md: 110 },
                  height: { xs: 90, md: 110 },
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "3px solid #00BFFF",
                  boxShadow: "0 0 20px rgba(0, 191, 255, 0.7)",
                }}
              >
                <Box
                  component="img"
                  src={traders[selectedTrader].image}
                  alt={`Featured Trader ${traders[selectedTrader].name}`}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>

              {/* Trader Info Box - Right */}
              <Box
                sx={{
                  width: { xs: 180, md: 220 },
                  height: { xs: 140, md: 160 },
                  backgroundColor: "#0a1620",
                  borderRadius: "12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  padding: 2,
                  border: "1px solid rgba(0, 191, 255, 0.2)",
                  boxShadow: "0 0 20px rgba(0, 191, 255, 0.1)",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    color: "white",
                    mb: 0.5,
                  }}
                >
                  Trader Since:
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.4rem", md: "1.8rem" },
                    fontWeight: 700,
                    color: "white",
                    mb: 2,
                  }}
                >
                  {traders[selectedTrader].since}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    color: "white",
                    mb: 0.5,
                  }}
                >
                  Win Rate:
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.4rem", md: "1.8rem" },
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  {traders[selectedTrader].winRate}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default HomeTeamSection
