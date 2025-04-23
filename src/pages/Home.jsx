"use client"

import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Chip,
  Container,
  useTheme,
  alpha,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material"
import { Link as RouterLink } from "react-router-dom"
import { useEffect, useRef } from "react"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import PersonIcon from "@mui/icons-material/Person"
import HomeFAQs from "../components/HomeFAQS"
import HomeTrackRecord from "../components/HomeTrackRecord"
import HomeTeamSection from "../components/HomeTeamSection"

// Promotional banner component with continuous animation
const PromoBanner = () => {
  const bannerRef = useRef(null)

  useEffect(() => {
    const banner = bannerRef.current
    if (!banner) return

    // Clone the content for seamless looping
    const content = banner.innerHTML
    banner.innerHTML = content + content

    const animate = () => {
      if (banner.scrollLeft >= banner.scrollWidth / 2) {
        banner.scrollLeft = 0
      } else {
        banner.scrollLeft += 1
      }
      requestAnimationFrame(animate)
    }

    const animation = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animation)
    }
  }, [])

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        py: 1,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        overflow: "hidden",
        width: "100vw",
      }}
    >
      <Box
        ref={bannerRef}
        sx={{
          display: "flex",
          overflowX: "hidden",
          whiteSpace: "nowrap",
          width: "100%",
        }}
      >
        {Array(6)
          .fill()
          .map((_, i) => (
            <Box
              key={i}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                whiteSpace: "nowrap",
                px: 4,
              }}
            >
              <span role="img" aria-label="fire">
                🔥
              </span>
              <Typography variant="body2" component="span" sx={{ mx: 1 }}>
                LIMITED-TIME OFFER:
              </Typography>
              <Typography variant="body2" component="span" color="primary" fontWeight="bold">
                56% OFF
              </Typography>
            </Box>
          ))}
      </Box>
    </Box>
  )
}

// Preview card component
const PreviewCard = ({ image, category, date, author, title, description }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: "#0a0a0a",
        borderRadius: 2,
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
        },
        border: "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: 200,
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.8)",
          }}
        />

        {/* Category chip */}
        <Chip
          label={category}
          size="small"
          sx={{
            position: "absolute",
            bottom: 16,
            left: 16,
            bgcolor: "rgba(0,0,0,0.6)",
            color: "white",
            fontWeight: "medium",
            fontSize: "0.75rem",
          }}
        />
      </Box>

      <Box sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* Date and author */}
        <Box sx={{ display: "flex", mb: 2, color: "text.secondary", fontSize: "0.8rem" }}>
          <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
            <AccessTimeIcon sx={{ fontSize: "0.9rem", mr: 0.5 }} />
            <Typography variant="caption">{date}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <PersonIcon sx={{ fontSize: "0.9rem", mr: 0.5 }} />
            <Typography variant="caption">{author}</Typography>
          </Box>
        </Box>

        {/* Title */}
        <Typography
          variant="h6"
          component={RouterLink}
          to={`/previews/${title.toLowerCase().replace(/\s+/g, "-")}`}
          sx={{
            mb: 1.5,
            lineHeight: 1.3,
            color: "white",
            textDecoration: "none",
            "&:hover": {
              color: "primary.main",
            },
          }}
        >
          {title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            textOverflow: "ellipsis",
          }}
        >
          {description}
        </Typography>
      </Box>
    </Paper>
  )
}

// Hero section component
const HeroSection = () => {
  const theme = useTheme()

  // Player images with their positions - positioned in the corners of the hero section
  const playerImages = [
    {
      image: "/images/player1.png",
      position: { top: "2%", right: "-55%" },
      size: { xs: 120, md: 160 },
      delay: "0s",
      zIndex: 3,
    },
    {
      image: "/images/player2.png",
      position: { bottom: "15%", right: "-35%" },
      size: { xs: 130, md: 180 },
      delay: "0.3s",
      zIndex: 3,
    },
    {
      image: "/images/player3.png",
      position: { bottom: "5%", left: "-5%" },
      size: { xs: 140, md: 190 },
      delay: "0.6s",
      zIndex: 3,
    },
    {
      image: "/images/player4.png",
      position: { top: "2%", left: "-22%" },
      size: { xs: 120, md: 170 },
      delay: "0.9s",
      zIndex: 3,
    },
    {
      image: "/images/player5.png",
      position: { bottom: "-21%", right: "-25%" },
      size: { xs: 110, md: 150 },
      delay: "1.2s",
      zIndex: 3,
    },
  ]

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        width: "100vw",
        background: "#050e14",
        pt: { xs: 8, md: 10 },
        pb: { xs: 10, md: 12 },
        minHeight: "100vh",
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
          opacity: 0.1,
          backgroundImage: "radial-gradient(circle at 20% 30%, rgba(0, 191, 255, 0.4) 0%, transparent 40%)",
          zIndex: 0,
        }}
      />

      {/* Circuit lines */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.15,
          backgroundImage: `
            linear-gradient(to right, #00BFFF 1px, transparent 1px),
            linear-gradient(to bottom, #00BFFF 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1, height: "100%", px: { xs: 6, md: 12 } }}>
        <Grid container spacing={0}>
          {/* Left content column */}
          <Grid item xs={12} md={4} sx={{ position: "relative", zIndex: 2 }}>
            <Box sx={{ pt: { xs: 4, md: 8 }, pr: { xs: 0, md: 4 } }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "3.5rem", sm: "4.5rem", md: "5.5rem" },
                  lineHeight: 1,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  mb: 3,
                  color: "#00BFFF",
                  textTransform: "uppercase",
                }}
              >
                ANALYTICS
                <br />
                TO BEAT
                <br />
                THE ODDS
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  color: "#00BFFF",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                }}
              >
                AI-powered betting picks, refined by 8+ years of expert trading experience.
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: alpha(theme.palette.common.white, 0.7),
                  mb: 4,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  maxWidth: "90%",
                }}
              >
                SHARPBETTOR.ai is not an online casino, sportsbook, or gambling operator.
                <br />
                For informational purposes only, please gamble responsibly.
              </Typography>

              <Button
                variant="contained"
                color="primary"
                size="large"
                component={RouterLink}
                to="/register"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: "none",
                  mt: 2,
                }}
              >
                Start Winning
              </Button>
            </Box>
          </Grid>

          {/* Right image column - Phone mockup with player circles around it */}
          <Grid item xs={12} md={8} sx={{ position: "relative" }}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: { xs: 500, md: "100%" },
                mt: { xs: 4, md: 0 },
              }}
            >
              {/* Phone mockup */}
              <Box
                sx={{
                  position: "relative",
                  width: { xs: "280px", md: "320px" },
                  height: { xs: "570px", md: "650px" },
                  transform: "rotate(5deg)",
                  zIndex: 2,
                  borderRadius: "36px",
                  border: "10px solid #1a1a1a",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                  overflow: "hidden",
                }}
              >
                {/* Phone content */}
                <Box
                  component="img"
                  src="/images/betting_hero_mobile.png"
                  alt="Mobile app preview"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    background: "linear-gradient(135deg, #0a0a20 0%, #101035 100%)",
                  }}
                />
              </Box>

              {/* Player circular images positioned around the phone */}
              {playerImages.map((player, index) => (
                <Box
                  key={index}
                  sx={{
                    position: "absolute",
                    width: player.size,
                    height: player.size,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "3px solid #00BFFF",
                    boxShadow: "0 0 30px rgba(0, 191, 255, 0.8)",
                    zIndex: 3, // Make sure circles are in front of the phone
                    ...player.position,
                    animation: `
                      bounce${index} 4s infinite ease-in-out ${player.delay},
                      glowPulse${index} 3s infinite alternate ease-in-out ${player.delay}
                    `,
                    "@keyframes bounce0": {
                      "0%, 100%": {
                        transform: "translateY(0) scale(1)",
                      },
                      "50%": {
                        transform: "translateY(-20px) scale(1.05)",
                      },
                    },
                    "@keyframes bounce1": {
                      "0%, 100%": {
                        transform: "translateY(0) scale(1)",
                      },
                      "50%": {
                        transform: "translateY(-15px) scale(1.03)",
                      },
                    },
                    "@keyframes bounce2": {
                      "0%, 100%": {
                        transform: "translateY(0) scale(1)",
                      },
                      "50%": {
                        transform: "translateY(-25px) scale(1.08)",
                      },
                    },
                    "@keyframes bounce3": {
                      "0%, 100%": {
                        transform: "translateY(0) scale(1)",
                      },
                      "50%": {
                        transform: "translateY(-18px) scale(1.04)",
                      },
                    },
                    "@keyframes bounce4": {
                      "0%, 100%": {
                        transform: "translateY(0) scale(1)",
                      },
                      "50%": {
                        transform: "translateY(-22px) scale(1.06)",
                      },
                    },
                    "@keyframes glowPulse0": {
                      "0%": {
                        boxShadow: "0 0 5px rgba(0, 191, 255, 0.3)",
                        borderColor: "rgba(0, 191, 255, 0.6)",
                      },
                      "100%": {
                        boxShadow: "0 0 30px rgba(0, 191, 255, 0.9), 0 0 50px rgba(0, 191, 255, 0.4)",
                        borderColor: "#00BFFF",
                      },
                    },
                    "@keyframes glowPulse1": {
                      "0%": {
                        boxShadow: "0 0 8px rgba(0, 191, 255, 0.4)",
                        borderColor: "rgba(0, 191, 255, 0.7)",
                      },
                      "100%": {
                        boxShadow: "0 0 35px rgba(0, 191, 255, 0.95), 0 0 55px rgba(0, 191, 255, 0.5)",
                        borderColor: "#00BFFF",
                      },
                    },
                    "@keyframes glowPulse2": {
                      "0%": {
                        boxShadow: "0 0 10px rgba(0, 191, 255, 0.5)",
                        borderColor: "rgba(0, 191, 255, 0.8)",
                      },
                      "100%": {
                        boxShadow: "0 0 40px rgba(0, 191, 255, 1), 0 0 60px rgba(0, 191, 255, 0.6)",
                        borderColor: "#00BFFF",
                      },
                    },
                    "@keyframes glowPulse3": {
                      "0%": {
                        boxShadow: "0 0 7px rgba(0, 191, 255, 0.35)",
                        borderColor: "rgba(0, 191, 255, 0.65)",
                      },
                      "100%": {
                        boxShadow: "0 0 32px rgba(0, 191, 255, 0.9), 0 0 52px rgba(0, 191, 255, 0.45)",
                        borderColor: "#00BFFF",
                      },
                    },
                    "@keyframes glowPulse4": {
                      "0%": {
                        boxShadow: "0 0 9px rgba(0, 191, 255, 0.45)",
                        borderColor: "rgba(0, 191, 255, 0.75)",
                      },
                      "100%": {
                        boxShadow: "0 0 38px rgba(0, 191, 255, 0.95), 0 0 58px rgba(0, 191, 255, 0.55)",
                        borderColor: "#00BFFF",
                      },
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={player.image}
                    alt={`Sports player ${index + 1}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              ))}

              {/* Enhanced connecting lines with animation */}
              {[
                { start: { top: "20%", right: "15%" }, end: { top: "20%", right: "0%" } },
                { start: { bottom: "20%", right: "15%" }, end: { bottom: "15%", right: "0%" } },
                { start: { bottom: "20%", left: "15%" }, end: { bottom: "15%", left: "0%" } },
                { start: { top: "20%", left: "15%" }, end: { top: "20%", left: "0%" } },
                { start: { top: "50%", right: "15%" }, end: { top: "50%", right: "0%" } },
              ].map((line, index) => (
                <Box
                  key={`line-${index}`}
                  sx={{
                    position: "absolute",
                    height: "2px",
                    width: "100px",
                    background: "linear-gradient(90deg, rgba(0, 191, 255, 0.3), rgba(0, 191, 255, 0.7))",
                    boxShadow: "0 0 8px rgba(0, 191, 255, 0.5)",
                    zIndex: 1,
                    ...line.start,
                    ...(line.end.right ? { transform: "rotate(0deg)" } : { transform: "rotate(0deg)" }),
                    animation: `pulseLine ${1 + index * 0.2}s infinite alternate ease-in-out`,
                    "@keyframes pulseLine": {
                      "0%": {
                        opacity: 0.5,
                        boxShadow: "0 0 5px rgba(0, 191, 255, 0.3)",
                      },
                      "100%": {
                        opacity: 0.9,
                        boxShadow: "0 0 15px rgba(0, 191, 255, 0.7)",
                      },
                    },
                  }}
                />
              ))}

              {/* Enhanced circuit dots with animation */}
              {[
                { top: "20%", right: "40%" },
                { top: "55%", right: "35%" },
                { bottom: "30%", right: "40%" },
                { bottom: "35%", left: "20%" },
                { top: "45%", left: "20%" },
              ].map((dot, index) => (
                <Box
                  key={`dot-${index}`}
                  sx={{
                    position: "absolute",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#00BFFF",
                    boxShadow: "0 0 10px rgba(0, 191, 255, 0.8)",
                    zIndex: 1,
                    ...dot,
                    animation: `pulseDot ${1.5 + index * 0.3}s infinite alternate ease-in-out`,
                    "@keyframes pulseDot": {
                      "0%": {
                        opacity: 0.5,
                        transform: "scale(0.8)",
                        boxShadow: "0 0 5px rgba(0, 191, 255, 0.5)",
                      },
                      "100%": {
                        opacity: 1,
                        transform: "scale(1.2)",
                        boxShadow: "0 0 15px rgba(0, 191, 255, 0.9)",
                      },
                    },
                  }}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

// Preview section component
const PreviewSection = () => {
  const theme = useTheme()

  // Sample preview data
  const previews = [
    {
      image: "/placeholder.svg?height=300&width=500&text=NBA",
      category: "NBA",
      date: "24 Mar 2025",
      author: "Malachi",
      title: "NBA Betting Insights Sunday 23rd March",
      description:
        "Matchup previews and betting insights for Sunday's NBA fixtures. Get expert analysis on key games including Miami vs LA Clippers.",
    },
    {
      image: "/placeholder.svg?height=300&width=500&text=Football",
      category: "Football",
      date: "23 Mar 2025",
      author: "Lentil",
      title: "Spain vs Netherlands: Nations League Quarter-Final Preview",
      description:
        "Spain and the Netherlands face off in the second leg of their UEFA Nations League quarter-final at the Mestalla in Valencia on Sunday. The first le...",
    },
    {
      image: "/placeholder.svg?height=300&width=500&text=Football",
      category: "Football",
      date: "23 Mar 2025",
      author: "Lentil",
      title: "Scotland vs Greece: Nations League Play-Off Preview",
      description:
        "Scotland host Greece at Hampden on Sunday in the second leg of their Nations League play-off. Despite a mixed 2024 for Steve Clarke's Scotland side...",
    },
  ]

  return (
    <Box sx={{ py: 8, bgcolor: "background.default", width: "100vw" }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          gutterBottom
          sx={{
            fontSize: { xs: "2rem", md: "3rem" },
            textTransform: "uppercase",
            mb: 2,
          }}
        >
          Latest Previews
        </Typography>

        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6, maxWidth: 800, mx: "auto" }}>
          Stay informed with the latest news, articles, and updates across leagues, teams, players, and matches.
        </Typography>

        <Box sx={{ mb: 4 }}>
          {previews.map((preview, index) => (
            <Card
              key={index}
              sx={{
                bgcolor: "#111111",
                borderRadius: 2,
                overflow: "hidden",
                mb: 3,
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                },
              }}
              component={RouterLink}
              to={`/previews/${preview.title.toLowerCase().replace(/\s+/g, "-")}`}
              sx={{
                textDecoration: "none",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  height: { xs: "auto", md: "200px" },
                }}
              >
                {/* Preview Image */}
                <Box
                  sx={{
                    position: "relative",
                    width: { xs: "100%", md: "300px" },
                    height: { xs: "200px", md: "100%" },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={preview.image}
                    alt={preview.title}
                    sx={{
                      height: "100%",
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />

                  {/* Category Tag */}
                  <Chip
                    label={preview.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      bgcolor: "rgba(0,0,0,0.6)",
                      color: "white",
                      fontWeight: "medium",
                      fontSize: "0.75rem",
                    }}
                  />
                </Box>

                <CardContent
                  sx={{
                    p: 3,
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: { xs: "100%", md: "calc(100% - 300px)" },
                  }}
                >
                  {/* Date and Author */}
                  <Box sx={{ display: "flex", mb: 2, color: "text.secondary", fontSize: "0.8rem" }}>
                    <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
                      <AccessTimeIcon sx={{ fontSize: "0.9rem", mr: 0.5 }} />
                      <Typography variant="caption">{preview.date}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <PersonIcon sx={{ fontSize: "0.9rem", mr: 0.5 }} />
                      <Typography variant="caption">{preview.author}</Typography>
                    </Box>
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 1.5,
                      lineHeight: 1.3,
                      color: "white",
                      fontSize: { xs: "1.1rem", md: "1.25rem" },
                      fontWeight: "bold",
                      "&:hover": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    {preview.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      textOverflow: "ellipsis",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {preview.description}
                  </Typography>

                  {/* Read More Button */}
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      alignSelf: "flex-start",
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                      color: theme.palette.primary.main,
                      borderRadius: 6,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: theme.palette.primary.main,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                      },
                      px: 2,
                      py: 0.5,
                      fontSize: "0.8rem",
                    }}
                  >
                    Read Preview
                  </Button>
                </CardContent>
              </Box>
            </Card>
          ))}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <Button variant="outlined" color="primary" component={RouterLink} to="/previews" size="large">
            View All Previews
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

function Home() {
  return (
    <Box sx={{ width: "100vw", overflow: "hidden" }}>
      <PromoBanner />
      <HeroSection />
      <HomeTeamSection />
      <PreviewSection />
      <HomeTrackRecord />
      <HomeFAQs />
    </Box>
  )
}

export default Home
