"use client"

import { useState, useEffect } from "react"
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Rating,
  Link,
  useTheme,
  alpha,
  Grid,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Divider,
  IconButton,
  Tooltip,
  Fade,
  Skeleton,
} from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import FilterListIcon from "@mui/icons-material/FilterList"
import VerifiedIcon from "@mui/icons-material/Verified"
import FavoriteIcon from "@mui/icons-material/Favorite"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import CompareArrowsIcon from "@mui/icons-material/CompareArrows"
import ThumbUpIcon from "@mui/icons-material/ThumbUp"
import { motion } from "framer-motion"

function Sportsbooks() {
  const theme = useTheme()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState(0)
  const [selectedSportsbooks, setSelectedSportsbooks] = useState([])
  const [showComparison, setShowComparison] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [favorites, setFavorites] = useState([])
  const [hoveredSportsbookId, setHoveredSportsbookId] = useState(null)

  const [sportsbooks, setSportsbooks] = useState([
    {
      id: 1,
      name: "bet365",
      logo: "/placeholder.svg?height=50&width=120&text=bet365",
      rating: 4.6,
      description:
        "Bet365 is the market leader for sports betting, offering a deep selection of sports and markets for users to choose from. Their in-play betting options are among the best in the industry, with live streaming available for many events.",
      offer: "BET £10 & GET £30 IN FREE BETS",
      logoBackground: "#027b5b",
      features: ["Live Streaming", "Cash Out", "Bet Builder", "Edit Bet"],
      recommended: true,
      userReviews: 1245,
      category: "All Sports",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Enhanced Odds",
    },
    {
      id: 2,
      name: "Sky Bet",
      logo: "/placeholder.svg?height=50&width=120&text=SKY+BET",
      rating: 4.5,
      description:
        "Sky Bet is a popular choice thanks to its strong association with Sky Sports, offering exclusive promotions and integrated experience. Their mobile app is one of the best in the industry, with a clean interface and fast performance.",
      offer: "£30 IN FREE BETS WHEN YOU PLACE ANY BET",
      logoBackground: "#0033a0",
      features: ["Request a Bet", "Cash Out", "Price Boosts", "Acca Insurance"],
      recommended: true,
      userReviews: 987,
      category: "Football",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-2 days",
      specialOffer: "Price Boosts",
    },
    {
      id: 3,
      name: "Unibet",
      logo: "/placeholder.svg?height=50&width=120&text=UNIBET",
      rating: 4.5,
      description:
        "Unibet is an established player in many European markets. Unibet is a strong all-rounder, offering an excellent live betting experience and competitive odds across a wide range of sports and markets.",
      offer: "BET £10 GET £40 IN BONUSES",
      logoBackground: "#2a8d46",
      features: ["Live Streaming", "Cash Out", "Bet Builder", "Stats Centre"],
      recommended: false,
      userReviews: 756,
      category: "All Sports",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Skrill"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: null,
    },
    {
      id: 4,
      name: "BetVictor",
      logo: "/placeholder.svg?height=50&width=120&text=BETVICTOR",
      rating: 4.5,
      description:
        "BetVictor combines competitive odds with a clean, user-friendly interface. They excel in football betting, particularly with their #PriceItUp feature that allows customers to create their own unique bets.",
      offer: "GET £30 IN FOOTBALL FREE BETS",
      logoBackground: "#15a0dc",
      features: ["#PriceItUp", "Cash Out", "Acca Insurance", "Best Odds Guaranteed"],
      recommended: false,
      userReviews: 623,
      category: "Football",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Acca Insurance",
    },
    {
      id: 5,
      name: "BetMGM",
      logo: "/placeholder.svg?height=50&width=120&text=BETMGM",
      rating: 4.5,
      description:
        "Launched in the UK 2023, BetMGM offers competitive pricing and excellent Bet Builder options, providing users with a premium betting experience backed by one of the world's largest gaming companies.",
      offer: "BET £10 GET £40",
      logoBackground: "#000000",
      features: ["Parlay Builder", "Cash Out", "Live Streaming", "Early Payout"],
      recommended: false,
      userReviews: 412,
      category: "All Sports",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£10",
      withdrawalTime: "1-5 days",
      specialOffer: "Odds Boost",
    },
    {
      id: 6,
      name: "William Hill",
      logo: "/placeholder.svg?height=50&width=120&text=William+Hill",
      rating: 4.5,
      description:
        "Having been established in 1934, William Hill is one of the oldest bookmakers around and remains a top choice for UK bettors. They offer a comprehensive betting experience with excellent customer service.",
      offer: "FOOTBALL ACCA WINNINGS BOOST",
      logoBackground: "#00224c",
      features: ["#YourOdds", "Cash Out", "Live Streaming", "Acca Freedom"],
      recommended: false,
      userReviews: 1023,
      category: "Horse Racing",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Acca Boost",
    },
    {
      id: 7,
      name: "Paddy Power",
      logo: "/placeholder.svg?height=50&width=120&text=PADDY+POWER",
      rating: 4.4,
      description:
        "Renowned for their genius marketing campaigns, Irish-themed Paddy Power is a strong player in the sports betting market. They offer regular money-back specials and enhanced odds promotions.",
      offer: "£/€30 FREE BET WHEN YOU BET £/€5",
      logoBackground: "#004c24",
      features: ["Power Prices", "Cash Out", "Bet Builder", "Same Game Multi"],
      recommended: false,
      userReviews: 876,
      category: "Football",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Money Back Specials",
    },
    {
      id: 8,
      name: "Ladbrokes",
      logo: "/placeholder.svg?height=50&width=120&text=Ladbrokes",
      rating: 4.3,
      description:
        "Ladbrokes is a household name in betting, being one of the industry leaders in a number of European countries. Their Odds Boost feature is popular among customers looking for enhanced value.",
      offer: "NEW CUSTOMERS GET £20 FREE BETS.",
      logoBackground: "#e2001a",
      features: ["Odds Boost", "Cash Out", "Edit Bet", "Best Odds Guaranteed"],
      recommended: false,
      userReviews: 765,
      category: "Horse Racing",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Odds Boost",
    },
    {
      id: 9,
      name: "Betfred",
      logo: "/placeholder.svg?height=50&width=120&text=BETFRED",
      rating: 3.8,
      description:
        "Betfred is a well-established bookmaker with a strong focus on football and horse racing. They have a good selection of promotions and their PickYourPunt feature allows customers to request custom bets.",
      offer: "£50 IN FREE BETS IF YOU BET £10",
      logoBackground: "#0072ce",
      features: ["PickYourPunt", "Cash Out", "Double Delight", "Hat-Trick Heaven"],
      recommended: false,
      userReviews: 543,
      category: "Football",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: null,
    },
    {
      id: 10,
      name: "Coral",
      logo: "/placeholder.svg?height=50&width=120&text=CORAL",
      rating: 4.2,
      description:
        "Coral offers a comprehensive betting experience with competitive odds across a wide range of sports and markets. Their Smart Boost feature provides daily enhanced odds on popular selections.",
      offer: "GET £20 IN FREE BETS WHEN YOU BET £5",
      logoBackground: "#1b4e9b",
      features: ["Smart Boost", "Cash Out", "Build Your Bet", "Football Jackpot"],
      recommended: false,
      userReviews: 654,
      category: "Football",
      depositMethods: ["Visa", "Mastercard", "PayPal", "Apple Pay"],
      minDeposit: "£5",
      withdrawalTime: "1-3 days",
      specialOffer: "Smart Boost",
    },
  ])

  // Categories for filtering
  const categories = ["All", "Football", "Horse Racing", "Tennis", "Basketball", "eSports"]

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  // Filter sportsbooks based on search query and active tab
  const filteredSportsbooks = sportsbooks.filter((sportsbook) => {
    const matchesSearch =
      sportsbook.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sportsbook.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      activeTab === 0 ||
      (activeTab === 1 && sportsbook.recommended) ||
      (activeTab === 2 && favorites.includes(sportsbook.id)) ||
      (activeTab === 3 && sportsbook.specialOffer)
    return matchesSearch && matchesCategory
  })

  // Toggle sportsbook selection for comparison
  const toggleSportsbookSelection = (id) => {
    if (selectedSportsbooks.includes(id)) {
      setSelectedSportsbooks(selectedSportsbooks.filter((sbId) => sbId !== id))
    } else {
      if (selectedSportsbooks.length < 3) {
        setSelectedSportsbooks([...selectedSportsbooks, id])
      }
    }
  }

  // Toggle favorite
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((sbId) => sbId !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  // Get tab label with count
  const getTabLabel = (label, count) => (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      {label}
      {count > 0 && (
        <Chip
          label={count}
          size="small"
          sx={{
            ml: 1,
            height: 20,
            fontSize: "0.75rem",
            bgcolor: alpha(theme.palette.primary.main, 0.2),
            color: theme.palette.primary.main,
          }}
        />
      )}
    </Box>
  )

  return (
    <Box sx={{ width: "100%", bgcolor: "#000000", py: 6, minHeight: "100vh" }}>
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 2,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, #ffffff)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}
          >
            TOP UK SPORTSBOOKS
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              maxWidth: "80%",
              fontSize: "1.1rem",
              mb: 4,
            }}
          >
            Explore the top UK sportsbooks and find the best bonuses, features, and betting experiences. Our expert
            reviews help you make informed decisions.
          </Typography>
        </Box>

        {/* Search and Filter Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            mb: 4,
            alignItems: "center",
          }}
        >
          {/* Search Bar */}
          <TextField
            placeholder="Search sportsbooks..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: theme.palette.primary.main }} />
                </InputAdornment>
              ),
              sx: {
                bgcolor: alpha("#111111", 0.7),
                borderRadius: 2,
                "& fieldset": {
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  transition: "border-color 0.3s",
                },
                "&:hover fieldset": {
                  borderColor: alpha(theme.palette.primary.main, 0.5),
                },
                height: 56,
                pr: 1,
                "&.Mui-focused fieldset": {
                  borderColor: theme.palette.primary.main,
                  borderWidth: 2,
                },
              },
            }}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: theme.palette.primary.main,
                borderWidth: 2,
              },
            }}
          />

          {/* Filter Button */}
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            sx={{
              display: { xs: "none", md: "flex" },
              borderColor: alpha(theme.palette.primary.main, 0.5),
              color: "white",
              borderRadius: 2,
              height: 56,
              px: 3,
              "&:hover": {
                borderColor: theme.palette.primary.main,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
              },
            }}
          >
            Filters
          </Button>

          {/* Compare Button */}
          <Button
            variant="contained"
            color="primary"
            startIcon={<CompareArrowsIcon />}
            disabled={selectedSportsbooks.length < 2}
            onClick={() => setShowComparison(true)}
            sx={{
              display: { xs: "none", md: "flex" },
              borderRadius: 2,
              height: 56,
              px: 3,
              boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
              "&:hover": {
                boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.6)}`,
                transform: "translateY(-2px)",
              },
              transition: "all 0.3s",
              opacity: selectedSportsbooks.length < 2 ? 0.7 : 1,
            }}
          >
            Compare ({selectedSportsbooks.length}/3)
          </Button>
        </Box>

        {/* Mobile Buttons */}
        <Box sx={{ display: { xs: "flex", md: "none" }, gap: 2, mb: 3 }}>
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            fullWidth
            sx={{
              borderColor: alpha(theme.palette.primary.main, 0.5),
              color: "white",
              borderRadius: 2,
              height: 48,
              "&:hover": {
                borderColor: theme.palette.primary.main,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
              },
            }}
          >
            Filters
          </Button>

          <Button
            variant="contained"
            color="primary"
            startIcon={<CompareArrowsIcon />}
            disabled={selectedSportsbooks.length < 2}
            onClick={() => setShowComparison(true)}
            fullWidth
            sx={{
              borderRadius: 2,
              height: 48,
              boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
              "&:hover": {
                boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.6)}`,
                transform: "translateY(-2px)",
              },
              transition: "all 0.3s",
              opacity: selectedSportsbooks.length < 2 ? 0.7 : 1,
            }}
          >
            Compare ({selectedSportsbooks.length}/3)
          </Button>
        </Box>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: alpha(theme.palette.primary.main, 0.2), mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTabs-indicator": {
                backgroundColor: theme.palette.primary.main,
                height: 3,
              },
              "& .MuiTab-root": {
                color: "rgba(255,255,255,0.7)",
                "&.Mui-selected": {
                  color: theme.palette.primary.main,
                  fontWeight: "bold",
                },
                py: 2,
              },
            }}
          >
            <Tab label={getTabLabel("All Sportsbooks", sportsbooks.length)} />
            <Tab label={getTabLabel("Recommended", sportsbooks.filter((sb) => sb.recommended).length)} />
            <Tab label={getTabLabel("My Favorites", favorites.length)} />
            <Tab label={getTabLabel("Special Offers", sportsbooks.filter((sb) => sb.specialOffer).length)} />
          </Tabs>
        </Box>

        {/* Sportsbooks Grid */}
        <Grid container spacing={2}>
          {isLoading ? (
            // Loading skeletons
            Array.from(new Array(4)).map((_, index) => (
              <Grid item xs={12} md={6} key={`skeleton-${index}`}>
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: alpha("#111111", 0.7),
                    borderRadius: 3,
                    height: "100%",
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  }}
                >
                  <Box sx={{ display: "flex", mb: 2 }}>
                    <Skeleton variant="rectangular" width={50} height={50} sx={{ mr: 2 }} />
                    <Box sx={{ width: "100%" }}>
                      <Skeleton variant="text" width="60%" height={30} />
                      <Skeleton variant="text" width="40%" height={24} />
                    </Box>
                  </Box>
                  <Skeleton variant="text" width="100%" height={20} />
                  <Skeleton variant="text" width="100%" height={20} />
                  <Skeleton variant="text" width="80%" height={20} />
                  <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                    <Skeleton variant="rectangular" width={120} height={40} />
                    <Skeleton variant="rectangular" width={120} height={40} />
                  </Box>
                </Paper>
              </Grid>
            ))
          ) : filteredSportsbooks.length > 0 ? (
            filteredSportsbooks.map((sportsbook) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={sportsbook.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                >
                  <Paper
                    sx={{
                      p: 0,
                      bgcolor: alpha("#111111", 0.7),
                      borderRadius: 2, // Reduced from 3
                      overflow: "hidden",
                      height: "100%",
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                      transition: "all 0.3s",
                      position: "relative",
                      "&:hover": {
                        boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.2)}`,
                        borderColor: alpha(theme.palette.primary.main, 0.3),
                      },
                    }}
                    onMouseEnter={() => setHoveredSportsbookId(sportsbook.id)}
                    onMouseLeave={() => setHoveredSportsbookId(null)}
                  >
                    {/* Recommended Badge */}
                    {sportsbook.recommended && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          right: 20,
                          bgcolor: theme.palette.primary.main,
                          color: "black",
                          py: 0.5,
                          px: 2,
                          borderBottomLeftRadius: 8,
                          borderBottomRightRadius: 8,
                          fontWeight: "bold",
                          fontSize: "0.75rem",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                          zIndex: 2,
                        }}
                      >
                        Recommended
                      </Box>
                    )}

                    {/* Special Offer Badge */}
                    {sportsbook.specialOffer && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 16,
                          left: -32,
                          bgcolor: "#FFD700",
                          color: "black",
                          py: 0.5,
                          px: 4,
                          fontWeight: "bold",
                          fontSize: "0.75rem",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                          transform: "rotate(-45deg)",
                          transformOrigin: "center",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          zIndex: 2,
                        }}
                      >
                        {sportsbook.specialOffer}
                      </Box>
                    )}

                    {/* Header with logo and rating */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "stretch",
                        borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                      }}
                    >
                      {/* Ranking number */}
                      <Box
                        sx={{
                          width: 40, // Reduced from 50
                          height: { xs: 40, md: "auto" }, // Reduced from 50
                          bgcolor: "#ffffff",
                          color: "#000000",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "bold",
                          fontSize: "1.2rem", // Reduced from 1.5rem
                        }}
                      >
                        {sportsbook.id}
                      </Box>

                      {/* Logo */}
                      <Box
                        sx={{
                          width: { xs: "100%", md: 140 }, // Reduced from 180
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          p: 1.5, // Reduced from 2
                          bgcolor: sportsbook.logoBackground || "transparent",
                        }}
                      >
                        <Box
                          component="img"
                          src={sportsbook.logo}
                          alt={`${sportsbook.name} logo`}
                          sx={{
                            maxWidth: "100%",
                            maxHeight: 40, // Reduced from 60
                          }}
                        />
                      </Box>

                      {/* Actions */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "flex-end",
                          p: 2,
                          ml: "auto",
                        }}
                      >
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Tooltip title="Add to comparison" arrow>
                            <IconButton
                              size="small"
                              onClick={() => toggleSportsbookSelection(sportsbook.id)}
                              sx={{
                                color: selectedSportsbooks.includes(sportsbook.id)
                                  ? theme.palette.primary.main
                                  : "rgba(255,255,255,0.7)",
                                bgcolor: selectedSportsbooks.includes(sportsbook.id)
                                  ? alpha(theme.palette.primary.main, 0.1)
                                  : "transparent",
                                "&:hover": {
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                },
                              }}
                            >
                              <CompareArrowsIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip
                            title={favorites.includes(sportsbook.id) ? "Remove from favorites" : "Add to favorites"}
                            arrow
                          >
                            <IconButton
                              size="small"
                              onClick={() => toggleFavorite(sportsbook.id)}
                              sx={{
                                color: favorites.includes(sportsbook.id) ? "#ff6b6b" : "rgba(255,255,255,0.7)",
                                "&:hover": {
                                  bgcolor: alpha("#ff6b6b", 0.1),
                                },
                              }}
                            >
                              {favorites.includes(sportsbook.id) ? (
                                <FavoriteIcon fontSize="small" />
                              ) : (
                                <FavoriteBorderIcon fontSize="small" />
                              )}
                            </IconButton>
                          </Tooltip>
                        </Box>

                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <ThumbUpIcon sx={{ fontSize: 14, color: "text.secondary", mr: 0.5 }} />
                          <Typography variant="caption" color="text.secondary">
                            {sportsbook.userReviews.toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    {/* Content */}
                    <Box sx={{ p: 2 }}>
                      {/* Rating and name */}
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
                            {sportsbook.name}
                            {sportsbook.verified && (
                              <VerifiedIcon
                                sx={{
                                  ml: 0.5,
                                  color: theme.palette.primary.main,
                                  fontSize: "1rem",
                                  verticalAlign: "middle",
                                }}
                              />
                            )}
                          </Typography>

                          <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                            <Rating
                              value={sportsbook.rating}
                              precision={0.1}
                              readOnly
                              size="small"
                              sx={{
                                "& .MuiRating-iconFilled": {
                                  color: "#FFD700",
                                },
                              }}
                            />
                            <Typography variant="body2" sx={{ ml: 1, fontWeight: "bold" }}>
                              {sportsbook.rating}/5
                            </Typography>
                          </Box>
                        </Box>

                        {/* Category chip */}
                        <Chip
                          label={sportsbook.category}
                          size="small"
                          sx={{
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                            fontWeight: "medium",
                            borderRadius: 1,
                          }}
                        />
                      </Box>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 1.5,
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          textOverflow: "ellipsis",
                          fontSize: "0.8rem",
                        }}
                      >
                        {sportsbook.description}
                      </Typography>

                      {/* Features */}
                      <Box sx={{ mb: 1.5 }}>
                        <Typography
                          variant="caption"
                          sx={{ mb: 0.5, color: theme.palette.primary.main, display: "block" }}
                        >
                          Key Features
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                          {sportsbook.features.slice(0, 3).map((feature, index) => (
                            <Chip
                              key={index}
                              label={feature}
                              size="small"
                              sx={{
                                bgcolor: alpha("#111111", 0.7),
                                color: "white",
                                borderRadius: 1,
                                height: 24,
                                fontSize: "0.7rem",
                                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                              }}
                            />
                          ))}
                          {sportsbook.features.length > 3 && (
                            <Chip
                              label={`+${sportsbook.features.length - 3}`}
                              size="small"
                              sx={{
                                bgcolor: alpha("#111111", 0.7),
                                color: "white",
                                borderRadius: 1,
                                height: 24,
                                fontSize: "0.7rem",
                                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                              }}
                            />
                          )}
                        </Box>
                      </Box>

                      {/* Deposit and Withdrawal Info */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1.5,
                          p: 1,
                          bgcolor: alpha("#000000", 0.3),
                          borderRadius: 1,
                          fontSize: "0.7rem",
                        }}
                      >
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.65rem" }}>
                            Min. Deposit
                          </Typography>
                          <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "0.75rem" }}>
                            {sportsbook.minDeposit}
                          </Typography>
                        </Box>
                        <Divider
                          orientation="vertical"
                          flexItem
                          sx={{ mx: 1, bgcolor: alpha(theme.palette.primary.main, 0.2) }}
                        />
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.65rem" }}>
                            Withdrawal
                          </Typography>
                          <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "0.75rem" }}>
                            {sportsbook.withdrawalTime}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Offer and CTA */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "column", sm: "row" },
                          justifyContent: "space-between",
                          alignItems: { xs: "stretch", sm: "center" },
                          gap: 1, // Reduced gap
                          p: 1.5, // Reduced padding
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                          borderRadius: 1, // Reduced border radius
                          border: `1px dashed ${alpha(theme.palette.primary.main, 0.3)}`,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="subtitle2" // Changed from h6 to subtitle2
                            sx={{
                              fontWeight: "bold",
                              fontSize: "0.8rem", // Smaller text
                              color: "white",
                            }}
                          >
                            {sportsbook.offer}
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", gap: 1 }}>
                          {/* Reduced gap */}
                          <Button
                            variant="outlined"
                            component={Link}
                            href="#"
                            size="small" // Added small size
                            sx={{
                              borderColor: alpha(theme.palette.primary.main, 0.5),
                              color: theme.palette.primary.main,
                              borderRadius: 1, // Reduced border radius
                              py: 0.5, // Reduced padding
                              px: 1, // Reduced padding
                              fontSize: "0.7rem", // Smaller text
                              "&:hover": {
                                borderColor: theme.palette.primary.main,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                              },
                              whiteSpace: "nowrap",
                            }}
                          >
                            Review
                          </Button>

                          <Button
                            variant="contained"
                            color="primary"
                            size="small" // Added small size
                            sx={{
                              bgcolor: "#00a651",
                              color: "white",
                              py: 0.5, // Reduced padding
                              px: 1, // Reduced padding
                              fontSize: "0.7rem", // Smaller text
                              fontWeight: "bold",
                              borderRadius: 1, // Reduced border radius
                              "&:hover": {
                                bgcolor: "#008c44",
                                transform: "translateY(-2px)",
                                boxShadow: "0 4px 8px rgba(0,166,81,0.4)",
                              },
                              transition: "all 0.3s",
                            }}
                          >
                            CLAIM BONUS
                          </Button>
                        </Box>
                      </Box>

                      {/* Remove or simplify the footer with T&Cs to save space */}
                      {/* Remove this section or make it much smaller */}
                    </Box>

                    {/* Hover overlay with quick actions */}
                    <Fade in={hoveredSportsbookId === sportsbook.id}>
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          bgcolor: "rgba(0,0,0,0.7)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: 0,
                          transition: "opacity 0.3s",
                          ...(hoveredSportsbookId === sportsbook.id && {
                            opacity: 1,
                          }),
                          zIndex: 10,
                        }}
                      >
                        <Box sx={{ display: "flex", gap: 2 }}>
                          <Button
                            variant="outlined"
                            sx={{
                              borderColor: "white",
                              color: "white",
                              borderRadius: 2,
                              "&:hover": {
                                borderColor: "white",
                                bgcolor: "rgba(255,255,255,0.1)",
                              },
                            }}
                          >
                            View Details
                          </Button>
                          <Button
                            variant="contained"
                            color="primary"
                            sx={{
                              borderRadius: 2,
                              fontWeight: "bold",
                              boxShadow: "0 4px 12px rgba(0,191,255,0.4)",
                              "&:hover": {
                                boxShadow: "0 6px 16px rgba(0,191,255,0.6)",
                              },
                            }}
                          >
                            Visit Site
                          </Button>
                        </Box>
                      </Box>
                    </Fade>
                  </Paper>
                </motion.div>
              </Grid>
            ))
          ) : (
            // No results
            <Box
              sx={{
                width: "100%",
                textAlign: "center",
                py: 8,
                px: 3,
                bgcolor: alpha("#111111", 0.7),
                borderRadius: 3,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              }}
            >
              <Box
                component="img"
                src="/placeholder.svg?height=120&width=120&text=No+Results"
                alt="No results"
                sx={{
                  width: 120,
                  height: 120,
                  mb: 3,
                  opacity: 0.7,
                }}
              />
              <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
                No sportsbooks found matching your criteria
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: "auto" }}>
                Try adjusting your search terms or filters to find what you're looking for.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  setSearchQuery("")
                  setActiveTab(0)
                }}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
                }}
              >
                Clear Filters
              </Button>
            </Box>
          )}
        </Grid>

        {/* Comparison Dialog */}
        {/* This would be implemented as a Dialog component showing a side-by-side comparison */}

        {/* Responsible Gambling Footer */}
        <Box
          sx={{
            mt: 6,
            p: 3,
            bgcolor: alpha("#111111", 0.7),
            borderRadius: 2,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            textAlign: "center",
          }}
        >
          <Typography variant="h6" sx={{ mb: 1, color: theme.palette.primary.main }}>
            Gamble Responsibly
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 800, mx: "auto" }}>
            We encourage responsible gambling and support problem gambling prevention. All sportsbooks listed are
            licensed and regulated by the UK Gambling Commission. If you feel you may have a gambling problem, please
            visit BeGambleAware.org or call the National Gambling Helpline at 0808 8020 133.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Sportsbooks

