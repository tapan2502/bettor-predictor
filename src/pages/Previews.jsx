"use client"

import React from "react"
import { useState, useRef, useEffect } from "react"
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Card,
  CardMedia,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  useTheme,
  alpha,
  Avatar,
  Divider,
  Slide,
  Stack,
  Paper,
} from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import AddIcon from "@mui/icons-material/Add"
import CloseIcon from "@mui/icons-material/Close"
import FilterListIcon from "@mui/icons-material/FilterList"
import SortIcon from "@mui/icons-material/Sort"
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer"
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball"
import SportsTennisIcon from "@mui/icons-material/SportsTennis"
import SportsFootballIcon from "@mui/icons-material/SportsFootball"
import SportsKabaddiIcon from "@mui/icons-material/SportsKabaddi"
import VisibilityIcon from "@mui/icons-material/Visibility"
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
import PersonIcon from "@mui/icons-material/Person"

// Slide transition for dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />
})

// Initial previews data
const initialPreviews = [
  {
    id: 1,
    title: "Everton vs Arsenal: Premier League Preview",
    description:
      "This Saturday, April 5, at 12:30 pm, the Premier League's action heats up as Everton host Arsenal at Goodison Park.",
    image: "/placeholder.svg?height=300&width=600&text=Everton+vs+Arsenal",
    category: "Football",
    date: "4 Apr 2025",
    author: "Chad",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=C",
    team1: "Everton",
    team2: "Arsenal",
    team1Logo: "/placeholder.svg?height=30&width=30&text=EFC",
    team2Logo: "/placeholder.svg?height=30&width=30&text=ARS",
    views: 1245,
    content: `
      <h2>Match Preview</h2>
      <p>This Saturday, April 5, at 12:30 pm, the Premier League's action heats up as Everton host Arsenal at Goodison Park. The Toffees are fighting to stay clear of the relegation zone, while the Gunners continue their push for the title.</p>
      
      <h3>Team News</h3>
      <p>Everton will be without Dominic Calvert-Lewin who remains sidelined with a hamstring injury. Arsenal have a fully fit squad with Bukayo Saka expected to start despite a minor knock in their last match.</p>
      
      <h3>Key Stats</h3>
      <ul>
        <li>Arsenal have won 4 of their last 5 Premier League matches</li>
        <li>Everton have struggled at home, winning just 3 of their 15 home games this season</li>
        <li>The reverse fixture ended in a 2-0 win for Arsenal</li>
      </ul>
      
      <h3>Betting Analysis</h3>
      <p>Arsenal are clear favorites at 1.65, with Everton at 5.50 and the draw at 3.80. Given Arsenal's strong away form and Everton's struggles, backing the Gunners looks the sensible option. Under 2.5 goals at 2.10 also offers value considering Everton's defensive approach in recent home games.</p>
    `,
  },
  {
    id: 2,
    title: "Aston Villa vs Nottingham Forest: Premier League Preview",
    description:
      "Aston Villa and Nottingham Forest will face off at Villa Park on Saturday evening in what promises to be a thrilling Premier League encounter.",
    image: "/placeholder.svg?height=300&width=600&text=Villa+vs+Forest",
    category: "Football",
    date: "4 Apr 2025",
    author: "Ricardo",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=R",
    team1: "Aston Villa",
    team2: "Nottingham Forest",
    team1Logo: "/placeholder.svg?height=30&width=30&text=AVL",
    team2Logo: "/placeholder.svg?height=30&width=30&text=NFO",
    views: 987,
    content: `
      <h2>Match Preview</h2>
      <p>Aston Villa and Nottingham Forest will face off at Villa Park on Saturday evening in what promises to be a thrilling Premier League encounter. Villa are pushing for European qualification while Forest are looking to secure their Premier League status.</p>
      
      <h3>Team News</h3>
      <p>Aston Villa will be without Boubacar Kamara who is out for the season. Nottingham Forest welcome back Taiwo Awoniyi who has recovered from a long-term injury.</p>
      
      <h3>Key Stats</h3>
      <ul>
        <li>Aston Villa have won 8 of their 15 home games this season</li>
        <li>Nottingham Forest have struggled away from home, winning just 2 of their 15 away games</li>
        <li>The reverse fixture ended in a 2-1 win for Aston Villa</li>
      </ul>
      
      <h3>Betting Analysis</h3>
      <p>Aston Villa are favorites at 1.75, with Nottingham Forest at 4.50 and the draw at 3.60. Villa's strong home form makes them a good bet, but Forest have shown they can be resilient. Both teams to score at 1.90 looks appealing given both teams' defensive vulnerabilities.</p>
    `,
  },
  {
    id: 3,
    title: "Barcelona vs Real Betis: La Liga Preview",
    description:
      "Barcelona host Real Betis on La Liga duty on Saturday evening. Barca are looking to hold on to top spot amid fixture congestion and a brewing injury crisis.",
    image: "/placeholder.svg?height=300&width=600&text=Barca+vs+Betis",
    category: "Football",
    date: "4 Apr 2025",
    author: "Lentil",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=L",
    team1: "Barcelona",
    team2: "Real Betis",
    team1Logo: "/placeholder.svg?height=30&width=30&text=FCB",
    team2Logo: "/placeholder.svg?height=30&width=30&text=RBB",
    views: 2341,
    content: `
      <h2>Match Preview</h2>
      <p>Barcelona host Real Betis on La Liga duty on Saturday evening. Barca are looking to hold on to top spot amid fixture congestion and a brewing injury crisis, while Betis are pushing for European qualification.</p>
      
      <h3>Team News</h3>
      <p>Barcelona will be without Frenkie de Jong and Pedri due to injuries. Real Betis have a fully fit squad with Isco expected to start in midfield.</p>
      
      <h3>Key Stats</h3>
      <ul>
        <li>Barcelona have won 12 of their 15 home games in La Liga this season</li>
        <li>Real Betis have been inconsistent away from home, winning 5 of their 15 away games</li>
        <li>The reverse fixture ended in a 2-2 draw</li>
      </ul>
      
      <h3>Betting Analysis</h3>
      <p>Barcelona are strong favorites at 1.45, with Real Betis at 6.50 and the draw at 4.50. Despite Barcelona's injury concerns, they should have enough quality to win at home. Over 2.5 goals at 1.70 looks good value given both teams' attacking capabilities.</p>
    `,
  },
  {
    id: 4,
    title: "Blackburn vs Middlesbrough: Championship Round 40 Game Preview",
    description:
      "Blackburn Rovers will host Middlesbrough at Ewood Park on Friday evening in a crucial Championship clash that could have significant implications for both sides' season objectives.",
    image: "/placeholder.svg?height=300&width=600&text=Blackburn+vs+Middlesbrough",
    category: "Football",
    date: "4 Apr 2025",
    author: "Ricardo",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=R",
    team1: "Blackburn",
    team2: "Middlesbrough",
    team1Logo: "/placeholder.svg?height=30&width=30&text=BLK",
    team2Logo: "/placeholder.svg?height=30&width=30&text=MID",
    views: 756,
    content: `
      <h2>Match Preview</h2>
      <p>Blackburn Rovers will host Middlesbrough at Ewood Park on Friday evening in a crucial Championship clash that could have significant implications for both sides' season objectives. Blackburn are fighting to stay clear of the relegation zone, while Middlesbrough are pushing for a playoff spot.</p>
      
      <h3>Team News</h3>
      <p>Blackburn will be without Sam Gallagher who is suspended. Middlesbrough have no fresh injury concerns with Emmanuel Latte Lath expected to lead the line.</p>
      
      <h3>Key Stats</h3>
      <ul>
        <li>Blackburn have won just 6 of their 19 home games this season</li>
        <li>Middlesbrough have been strong away from home, winning 9 of their 19 away games</li>
        <li>The reverse fixture ended in a 2-1 win for Middlesbrough</li>
      </ul>
      
      <h3>Betting Analysis</h3>
      <p>Middlesbrough are slight favorites at 2.20, with Blackburn at 3.20 and the draw at 3.30. Given Middlesbrough's strong away form and their push for the playoffs, they look good value. Both teams to score at 1.80 also appeals given both teams' defensive records.</p>
    `,
  },
  {
    id: 5,
    title: "NBA Betting Insights Thursday 3rd April",
    description: "Matchup previews and betting insights for Thursday's NBA fixtures.",
    image: "/placeholder.svg?height=300&width=600&text=NBA+Insights",
    category: "NBA",
    date: "3 Apr 2025",
    author: "Malachi",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=M",
    team1: "",
    team2: "",
    team1Logo: "",
    team2Logo: "",
    specialLabel: "BETTING INSIGHTS",
    views: 3210,
    content: `
      <h2>NBA Betting Insights</h2>
      <p>Thursday's NBA slate features 6 games with playoff implications across both conferences. Here's our analysis of the key matchups and betting opportunities.</p>
      
      <h3>Lakers vs Nuggets</h3>
      <p>The Lakers host the Nuggets in a rematch of last year's Western Conference Finals. Denver has dominated this matchup recently, winning the last 5 meetings. The Nuggets are 3-point favorites with the total set at 226.5.</p>
      <p><strong>Betting Angle:</strong> The Nuggets have covered in 4 of the last 5 meetings. Look for them to continue their dominance.</p>
      
      <h3>Celtics vs Bucks</h3>
      <p>Eastern Conference leaders Boston host Milwaukee in a potential playoff preview. The Celtics have been dominant at home while the Bucks have struggled on the road recently. Boston is favored by 5.5 with the total at 230.</p>
      <p><strong>Betting Angle:</strong> The Celtics are 8-2 ATS in their last 10 home games. They're the play here.</p>
      
      <h3>Injury Report</h3>
      <p>Key injuries to monitor: Giannis Antetokounmpo (knee) is questionable for the Bucks, while Anthony Davis (back) is probable for the Lakers.</p>
      
      <h3>Value Picks</h3>
      <p>Our model identifies these as the best value bets for Thursday:</p>
      <ul>
        <li>Nuggets +3 vs Lakers</li>
        <li>Celtics/Bucks Under 230</li>
        <li>Suns -4 vs Pelicans</li>
      </ul>
    `,
  },
  {
    id: 6,
    title: "Augsburg vs Bayern Munich: Bundesliga Preview",
    description: "Augsburg host league leaders Bayern Munich on Friday evening in Bundesliga action.",
    image: "/placeholder.svg?height=300&width=600&text=Augsburg+vs+Bayern",
    category: "Football",
    date: "3 Apr 2025",
    author: "Lentil",
    authorAvatar: "/placeholder.svg?height=40&width=40&text=L",
    team1: "Augsburg",
    team2: "Bayern Munich",
    team1Logo: "/placeholder.svg?height=30&width=30&text=AUG",
    team2Logo: "/placeholder.svg?height=30&width=30&text=BAY",
    views: 1876,
    content: `
      <h2>Match Preview</h2>
      <p>Augsburg host league leaders Bayern Munich on Friday evening in Bundesliga action. Bayern are looking to maintain their lead at the top of the table, while Augsburg are aiming to secure their Bundesliga status for another season.</p>
      
      <h3>Team News</h3>
      <p>Augsburg will be without Ruben Vargas who is suspended. Bayern Munich have several injury concerns with Manuel Neuer and Leroy Sane both doubtful.</p>
      
      <h3>Key Stats</h3>
      <ul>
        <li>Bayern Munich have won 13 of their 15 away games in the Bundesliga this season</li>
        <li>Augsburg have won just 5 of their 15 home games</li>
        <li>The reverse fixture ended in a 3-0 win for Bayern Munich</li>
      </ul>
      
      <h3>Betting Analysis</h3>
      <p>Bayern Munich are heavy favorites at 1.25, with Augsburg at 10.00 and the draw at 6.00. Given the disparity in quality, Bayern should win comfortably. Bayern -1.5 at 1.80 looks the best bet, while over 3.5 goals at 2.00 also appeals given Bayern's attacking prowess.</p>
    `,
  },
]

// Available categories for filtering with icons
const categories = [
  { name: "All", icon: <FilterListIcon /> },
  { name: "Football", icon: <SportsSoccerIcon /> },
  { name: "NFL", icon: <SportsFootballIcon /> },
  { name: "NBA", icon: <SportsBasketballIcon /> },
  { name: "Tennis", icon: <SportsTennisIcon /> },
  { name: "UFC", icon: <SportsKabaddiIcon /> },
]

// Sort options
const sortOptions = ["Newest First", "Oldest First", "Most Viewed", "A-Z", "Z-A"]

function Previews() {
  const theme = useTheme()
  const [previews, setPreviews] = useState(initialPreviews)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("Newest First")
  const [openDialog, setOpenDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newPreview, setNewPreview] = useState({
    title: "",
    description: "",
    image: "",
    category: "Football",
    team1: "",
    team2: "",
    team1Logo: "",
    team2Logo: "",
    specialLabel: "",
    content: "",
  })
  const [errors, setErrors] = useState({})
  const [showFilters, setShowFilters] = useState(false)
  const [selectedPreview, setSelectedPreview] = useState(null)
  const [previewDetailOpen, setPreviewDetailOpen] = useState(false)
  const previewCardRef = useRef(null)

  // Filter previews based on search query and selected category
  const filteredPreviews = previews.filter((preview) => {
    const matchesSearch =
      preview.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preview.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || preview.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Sort previews based on selected sort option
  const sortedPreviews = [...filteredPreviews].sort((a, b) => {
    switch (sortBy) {
      case "Newest First":
        return new Date(b.date) - new Date(a.date)
      case "Oldest First":
        return new Date(a.date) - new Date(b.date)
      case "Most Viewed":
        return b.views - a.views
      case "A-Z":
        return a.title.localeCompare(b.title)
      case "Z-A":
        return b.title.localeCompare(a.title)
      default:
        return 0
    }
  })

  const handleOpenDialog = () => {
    setOpenDialog(true)
    setErrors({})
    setNewPreview({
      title: "",
      description: "",
      image: "",
      category: "Football",
      team1: "",
      team2: "",
      team1Logo: "",
      team2Logo: "",
      specialLabel: "",
      content: "",
    })
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewPreview({
      ...newPreview,
      [name]: value,
    })

    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      })
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!newPreview.title.trim()) {
      newErrors.title = "Title is required"
    }

    if (!newPreview.description.trim()) {
      newErrors.description = "Description is required"
    }

    if (!newPreview.category) {
      newErrors.category = "Category is required"
    }

    if (newPreview.category !== "NBA" && (!newPreview.team1.trim() || !newPreview.team2.trim())) {
      newErrors.team1 = !newPreview.team1.trim() ? "Team 1 is required" : null
      newErrors.team2 = !newPreview.team2.trim() ? "Team 2 is required" : null
    }

    if (!newPreview.content.trim()) {
      newErrors.content = "Content is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      setIsLoading(true)

      // Simulate API call
      setTimeout(() => {
        // Create new preview object
        const newPreviewObj = {
          id: previews.length + 1,
          title: newPreview.title,
          description: newPreview.description,
          image:
            newPreview.image ||
            `/placeholder.svg?height=300&width=600&text=${encodeURIComponent(newPreview.team1)}+vs+${encodeURIComponent(newPreview.team2)}`,
          category: newPreview.category,
          date: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
          author: "You", // Could be replaced with actual user name
          authorAvatar: "/placeholder.svg?height=40&width=40&text=Y",
          team1: newPreview.team1,
          team2: newPreview.team2,
          team1Logo:
            newPreview.team1Logo ||
            `/placeholder.svg?height=30&width=30&text=${newPreview.team1.substring(0, 3).toUpperCase()}`,
          team2Logo:
            newPreview.team2Logo ||
            `/placeholder.svg?height=30&width=30&text=${newPreview.team2.substring(0, 3).toUpperCase()}`,
          specialLabel: newPreview.specialLabel,
          views: 0,
          content: newPreview.content,
        }

        // Add to previews array
        setPreviews([newPreviewObj, ...previews])
        setIsLoading(false)
        handleCloseDialog()
      }, 1000)
    }
  }

  const getCategoryIcon = (categoryName) => {
    const category = categories.find((cat) => cat.name === categoryName)
    return category ? category.icon : <FilterListIcon />
  }

  const handlePreviewClick = (preview) => {
    setSelectedPreview(preview)
    setPreviewDetailOpen(true)
  }

  const handleClosePreviewDetail = () => {
    setPreviewDetailOpen(false)
  }

  // Scroll to preview card when it's created
  useEffect(() => {
    if (previewCardRef.current) {
      previewCardRef.current.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }, [sortedPreviews])

  return (
    <Box sx={{ width: "100%", bgcolor: "#000000", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 1,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, #ffffff)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}
          >
            Previews
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              mb: 4,
              maxWidth: "80%",
              fontSize: "1.1rem",
            }}
          >
            Gain key insights to help you spot betting opportunities and stay ahead of the market.
          </Typography>
        </Box>

        {/* Search and Filter Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            mb: 3,
            alignItems: "center",
          }}
        >
          {/* Search Bar */}
          <TextField
            placeholder="Search previews..."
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

          {/* Filter Button (Mobile) */}
          <Box sx={{ display: { xs: "flex", md: "none" }, width: "100%", justifyContent: "space-between" }}>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setShowFilters(!showFilters)}
              sx={{
                borderColor: alpha(theme.palette.primary.main, 0.5),
                color: "white",
                borderRadius: 2,
                height: 56,
                flex: 1,
                mr: 1,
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
              startIcon={<AddIcon />}
              onClick={handleOpenDialog}
              sx={{
                borderRadius: 2,
                height: 56,
                flex: 1,
                boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
                "&:hover": {
                  boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.6)}`,
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s",
              }}
            >
              Add Preview
            </Button>
          </Box>

          {/* Sort Dropdown (Desktop) */}
          <FormControl sx={{ minWidth: 200, display: { xs: "none", md: "block" } }}>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              displayEmpty
              startAdornment={
                <InputAdornment position="start">
                  <SortIcon sx={{ color: theme.palette.primary.main, mr: 1 }} />
                </InputAdornment>
              }
              sx={{
                bgcolor: alpha("#111111", 0.7),
                borderRadius: 2,
                height: 56,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  transition: "border-color 0.3s",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: alpha(theme.palette.primary.main, 0.5),
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                  borderWidth: 2,
                },
              }}
            >
              {sortOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Add Preview Button (Desktop) */}
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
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
            }}
          >
            Add Preview
          </Button>
        </Box>

        {/* Category Filters */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
          {categories.map((category) => (
            <Chip
              key={category.name}
              label={category.name}
              icon={category.icon}
              onClick={() => setSelectedCategory(category.name)}
              sx={{
                bgcolor: selectedCategory === category.name ? theme.palette.primary.main : alpha("#111111", 0.7),
                color: "white",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: selectedCategory === category.name ? theme.palette.primary.dark : alpha("#222222", 0.8),
                },
                transition: "all 0.2s",
                border: `1px solid ${selectedCategory === category.name ? theme.palette.primary.main : "rgba(255, 255, 255, 0.1)"}`,
                py: 1.5,
                px: 2,
                "& .MuiChip-icon": {
                  color: selectedCategory === category.name ? "white" : theme.palette.primary.main,
                },
              }}
            />
          ))}
        </Box>

        {/* Preview Cards - List View */}
        <Box sx={{ mb: 4 }}>
          {sortedPreviews.map((preview, index) => (
            <Card
              key={preview.id}
              ref={index === 0 ? previewCardRef : null}
              sx={{
                bgcolor: alpha("#111111", 0.7),
                borderRadius: 2,
                overflow: "hidden",
                mb: 3,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                transition: "all 0.3s",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
                },
              }}
              onClick={() => handlePreviewClick(preview)}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  height: { xs: "auto", md: "220px" },
                }}
              >
                {/* Preview Image */}
                <Box
                  sx={{ position: "relative", width: { xs: "100%", md: "300px" }, height: { xs: "200px", md: "100%" } }}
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

                  {/* Gradient overlay */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)",
                    }}
                  />

                  {/* Category Tag */}
                  <Chip
                    icon={getCategoryIcon(preview.category)}
                    label={preview.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      bgcolor: alpha(theme.palette.background.paper, 0.8),
                      backdropFilter: "blur(4px)",
                      color: theme.palette.primary.main,
                      fontWeight: "bold",
                      fontSize: "0.75rem",
                      borderRadius: 5,
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                      "& .MuiChip-icon": {
                        color: theme.palette.primary.main,
                        fontSize: "0.875rem",
                      },
                    }}
                  />

                  {/* Views count */}
                  <Chip
                    icon={<VisibilityIcon sx={{ fontSize: "0.9rem" }} />}
                    label={preview.views.toLocaleString()}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      bgcolor: alpha(theme.palette.background.paper, 0.8),
                      backdropFilter: "blur(4px)",
                      color: "white",
                      fontWeight: "medium",
                      fontSize: "0.75rem",
                      borderRadius: 5,
                      "& .MuiChip-icon": {
                        color: "white",
                        fontSize: "0.875rem",
                      },
                    }}
                  />

                  {/* Teams and VS overlay - Only for team-based previews */}
                  {preview.team1 && preview.team2 ? (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        zIndex: 2,
                      }}
                    >
                      <Box sx={{ textAlign: "center" }}>
                        {preview.team1Logo && (
                          <Box
                            component="img"
                            src={preview.team1Logo}
                            alt={preview.team1}
                            sx={{
                              width: 40,
                              height: 40,
                              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                            }}
                          />
                        )}
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{
                          color: "white",
                          fontWeight: "bold",
                          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                          fontSize: "1.2rem",
                        }}
                      >
                        vs
                      </Typography>

                      <Box sx={{ textAlign: "center" }}>
                        {preview.team2Logo && (
                          <Box
                            component="img"
                            src={preview.team2Logo}
                            alt={preview.team2}
                            sx={{
                              width: 40,
                              height: 40,
                              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                            }}
                          />
                        )}
                      </Box>
                    </Box>
                  ) : preview.specialLabel ? (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 1,
                        zIndex: 2,
                      }}
                    >
                      <Box
                        component="img"
                        src="/placeholder.svg?height=100&width=100&text=NBA"
                        alt="NBA"
                        sx={{
                          width: 60,
                          height: 60,
                          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                        }}
                      />
                      <Typography
                        variant="h6"
                        sx={{
                          color: "white",
                          fontWeight: "bold",
                          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                          fontSize: "0.9rem",
                          background: `linear-gradient(90deg, ${theme.palette.primary.main}, #ffffff)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {preview.specialLabel}
                      </Typography>
                    </Box>
                  ) : null}
                </Box>

                {/* Content */}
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
                  <Box>
                    {/* Date and Author */}
                    <Box sx={{ display: "flex", mb: 1, alignItems: "center", justifyContent: "space-between" }}>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <AccessTimeIcon sx={{ fontSize: "0.9rem", mr: 0.5, color: theme.palette.primary.main }} />
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {preview.date}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="caption" sx={{ color: "text.secondary", mr: 1 }}>
                          {preview.author}
                        </Typography>
                        <Avatar
                          src={preview.authorAvatar}
                          alt={preview.author}
                          sx={{
                            width: 24,
                            height: 24,
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.5)}`,
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h5"
                      sx={{
                        mb: 1,
                        lineHeight: 1.3,
                        color: "white",
                        fontWeight: "bold",
                        fontSize: { xs: "1.1rem", md: "1.25rem" },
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
                        lineHeight: 1.5,
                        fontSize: "0.9rem",
                        display: { xs: "none", sm: "block" },
                      }}
                    >
                      {preview.description}
                    </Typography>
                  </Box>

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

        {/* No Results Message */}
        {sortedPreviews.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 8,
              px: 3,
              bgcolor: alpha("#111111", 0.7),
              borderRadius: 3,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              mt: 4,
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
              No previews found matching your criteria
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: "auto" }}>
              Try adjusting your search terms or filters to find what you're looking for.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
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

        {/* Preview Detail Dialog */}
        <Dialog
          open={previewDetailOpen}
          onClose={handleClosePreviewDetail}
          maxWidth="md"
          fullWidth
          TransitionComponent={Transition}
          PaperProps={{
            sx: {
              bgcolor: "#0a0a14",
              color: "white",
              borderRadius: 3,
              overflow: "hidden",
              boxShadow: `0 0 40px ${alpha(theme.palette.primary.main, 0.3)}`,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            },
          }}
        >
          {selectedPreview && (
            <>
              <DialogTitle
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 3,
                  borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}
              >
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                    {selectedPreview.title}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
                    <Chip
                      icon={getCategoryIcon(selectedPreview.category)}
                      label={selectedPreview.category}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        fontWeight: "medium",
                        borderRadius: 5,
                        "& .MuiChip-icon": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarTodayIcon sx={{ fontSize: "0.9rem", mr: 0.5, color: "text.secondary" }} />
                      <Typography variant="caption" color="text.secondary">
                        {selectedPreview.date}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <PersonIcon sx={{ fontSize: "0.9rem", mr: 0.5, color: "text.secondary" }} />
                      <Typography variant="caption" color="text.secondary">
                        {selectedPreview.author}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <VisibilityIcon sx={{ fontSize: "0.9rem", mr: 0.5, color: "text.secondary" }} />
                      <Typography variant="caption" color="text.secondary">
                        {selectedPreview.views.toLocaleString()} views
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <IconButton onClick={handleClosePreviewDetail} sx={{ color: "white" }}>
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <DialogContent sx={{ p: 0 }}>
                <Box sx={{ position: "relative", height: 300 }}>
                  <Box
                    component="img"
                    src={selectedPreview.image}
                    alt={selectedPreview.title}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)",
                    }}
                  />
                  {selectedPreview.team1 && selectedPreview.team2 ? (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        zIndex: 2,
                      }}
                    >
                      <Box sx={{ textAlign: "center" }}>
                        <Box
                          component="img"
                          src={selectedPreview.team1Logo}
                          alt={selectedPreview.team1}
                          sx={{
                            width: 80,
                            height: 80,
                            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                            mb: 1,
                          }}
                        />
                        <Typography
                          variant="h6"
                          sx={{
                            color: "white",
                            fontWeight: "bold",
                            textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                          }}
                        >
                          {selectedPreview.team1}
                        </Typography>
                      </Box>
                      <Typography
                        variant="h4"
                        sx={{
                          color: "white",
                          fontWeight: "bold",
                          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                        }}
                      >
                        vs
                      </Typography>
                      <Box sx={{ textAlign: "center" }}>
                        <Box
                          component="img"
                          src={selectedPreview.team2Logo}
                          alt={selectedPreview.team2}
                          sx={{
                            width: 80,
                            height: 80,
                            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                            mb: 1,
                          }}
                        />
                        <Typography
                          variant="h6"
                          sx={{
                            color: "white",
                            fontWeight: "bold",
                            textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                          }}
                        >
                          {selectedPreview.team2}
                        </Typography>
                      </Box>
                    </Box>
                  ) : selectedPreview.specialLabel ? (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 1,
                        zIndex: 2,
                      }}
                    >
                      <Box
                        component="img"
                        src="/placeholder.svg?height=100&width=100&text=NBA"
                        alt="NBA"
                        sx={{
                          width: 100,
                          height: 100,
                          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                        }}
                      />
                      <Typography
                        variant="h4"
                        sx={{
                          color: "white",
                          fontWeight: "bold",
                          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                          textTransform: "uppercase",
                          letterSpacing: 2,
                          background: `linear-gradient(90deg, ${theme.palette.primary.main}, #ffffff)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {selectedPreview.specialLabel}
                      </Typography>
                    </Box>
                  ) : null}
                </Box>
                <Box sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
                    {selectedPreview.title}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2 }}>
                    {selectedPreview.description}
                  </Typography>
                  <Divider sx={{ my: 3, borderColor: alpha(theme.palette.primary.main, 0.2) }} />
                  <Box
                    dangerouslySetInnerHTML={{ __html: selectedPreview.content }}
                    sx={{
                      "& h2": {
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        mb: 2,
                        mt: 3,
                        color: theme.palette.primary.main,
                      },
                      "& h3": {
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        mb: 1.5,
                        mt: 2.5,
                        color: "white",
                      },
                      "& p": {
                        mb: 2,
                        lineHeight: 1.6,
                      },
                      "& ul": {
                        pl: 3,
                        mb: 2,
                      },
                      "& li": {
                        mb: 1,
                      },
                      "& strong": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  />
                </Box>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.1)}` }}>
                <Button
                  onClick={handleClosePreviewDetail}
                  variant="outlined"
                  sx={{
                    color: "white",
                    borderColor: "rgba(255,255,255,0.3)",
                    "&:hover": {
                      borderColor: "white",
                      bgcolor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Close
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Add Preview Dialog */}
        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              bgcolor: "#0a0a14",
              color: "white",
              borderRadius: 3,
              overflow: "hidden",
              boxShadow: `0 0 40px ${alpha(theme.palette.primary.main, 0.3)}`,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            },
          }}
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 3,
              borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: "bold",
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, #ffffff)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Create New Preview
            </Typography>
            <IconButton
              onClick={handleCloseDialog}
              sx={{
                color: "rgba(255,255,255,0.7)",
                "&:hover": {
                  color: "white",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ p: 3 }}>
            <Box sx={{ mb: 3 }}>
              <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                <Box sx={{ flex: 2 }}>
                  <TextField
                    fullWidth
                    placeholder="Preview Title"
                    name="title"
                    value={newPreview.title}
                    onChange={handleInputChange}
                    variant="outlined"
                    error={!!errors.title}
                    helperText={errors.title}
                    InputProps={{
                      sx: {
                        borderRadius: 2,
                        bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                        height: 56,
                      },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: "rgba(255,255,255,0.1)",
                        },
                        "&:hover fieldset": {
                          borderColor: alpha(theme.palette.primary.main, 0.5),
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: theme.palette.primary.main,
                        },
                      },
                      "& .MuiInputBase-input": {
                        color: "white",
                      },
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <FormControl fullWidth error={!!errors.category}>
                    <Select
                      name="category"
                      value={newPreview.category}
                      onChange={handleInputChange}
                      displayEmpty
                      placeholder="Category"
                      sx={{
                        borderRadius: 2,
                        bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                        height: 56,
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "rgba(255,255,255,0.1)",
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: alpha(theme.palette.primary.main, 0.5),
                        },
                      }}
                      renderValue={(selected) => (
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          {getCategoryIcon(selected)}
                          <Box component="span" sx={{ ml: 1 }}>
                            {selected}
                          </Box>
                        </Box>
                      )}
                    >
                      {categories
                        .filter((cat) => cat.name !== "All")
                        .map((category) => (
                          <MenuItem key={category.name} value={category.name}>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              {category.icon}
                              <Box component="span" sx={{ ml: 1 }}>
                                {category.name}
                              </Box>
                            </Box>
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                </Box>
              </Stack>

              <TextField
                fullWidth
                placeholder="Brief description of the preview"
                name="description"
                value={newPreview.description}
                onChange={handleInputChange}
                variant="outlined"
                multiline
                rows={2}
                error={!!errors.description}
                helperText={errors.description}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                  },
                }}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: theme.palette.primary.main,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                  },
                }}
              />

              <Paper
                sx={{
                  p: 2,
                  mb: 3,
                  bgcolor: alpha(theme.palette.background.paper, 0.05),
                  borderRadius: 2,
                  border: `1px dashed ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
              >
                <Typography variant="subtitle2" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Match Details
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    fullWidth
                    placeholder="Team 1"
                    name="team1"
                    value={newPreview.team1}
                    onChange={handleInputChange}
                    variant="outlined"
                    error={!!errors.team1}
                    helperText={errors.team1}
                    InputProps={{
                      sx: {
                        borderRadius: 2,
                        bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                      },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: "rgba(255,255,255,0.1)",
                        },
                        "&:hover fieldset": {
                          borderColor: alpha(theme.palette.primary.main, 0.5),
                        },
                      },
                      "& .MuiInputBase-input": {
                        color: "white",
                      },
                    }}
                  />
                  <Typography variant="h6" sx={{ display: { xs: "none", sm: "flex" }, alignItems: "center" }}>
                    vs
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Team 2"
                    name="team2"
                    value={newPreview.team2}
                    onChange={handleInputChange}
                    variant="outlined"
                    error={!!errors.team2}
                    helperText={errors.team2}
                    InputProps={{
                      sx: {
                        borderRadius: 2,
                        bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                      },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: "rgba(255,255,255,0.1)",
                        },
                        "&:hover fieldset": {
                          borderColor: alpha(theme.palette.primary.main, 0.5),
                        },
                      },
                      "& .MuiInputBase-input": {
                        color: "white",
                      },
                    }}
                  />
                </Stack>
                <Typography variant="caption" sx={{ display: "block", mt: 1, color: "text.secondary" }}>
                  Leave empty for general previews or insights
                </Typography>
              </Paper>

              <TextField
                fullWidth
                placeholder="Preview content (supports HTML formatting)"
                name="content"
                value={newPreview.content}
                onChange={handleInputChange}
                variant="outlined"
                multiline
                rows={6}
                error={!!errors.content}
                helperText={errors.content}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: alpha("rgba(255,255,255,0.05)", 0.5),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: alpha(theme.palette.primary.main, 0.5),
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: theme.palette.primary.main,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                  },
                }}
              />
            </Box>
          </DialogContent>

          <DialogActions
            sx={{
              p: 3,
              borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Button
              onClick={handleCloseDialog}
              variant="text"
              sx={{
                color: "text.secondary",
                "&:hover": {
                  bgcolor: "transparent",
                  color: "white",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              disabled={isLoading}
              startIcon={
                isLoading ? (
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      animation: "spin 1s linear infinite",
                      "@keyframes spin": {
                        "0%": { transform: "rotate(0deg)" },
                        "100%": { transform: "rotate(360deg)" },
                      },
                    }}
                    component="span"
                  >
                    ⟳
                  </Box>
                ) : (
                  <AddIcon />
                )
              }
              sx={{
                borderRadius: 8,
                px: 4,
                py: 1,
                fontWeight: "bold",
                boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.3)}`,
                "&:hover": {
                  boxShadow: `0 6px 15px ${alpha(theme.palette.primary.main, 0.4)}`,
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s",
              }}
            >
              {isLoading ? "Creating..." : "Create Preview"}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  )
}

export default Previews
