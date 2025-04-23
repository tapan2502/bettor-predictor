"use client"

import { useState } from "react"
import { Box, Typography, Container, Grid, Button, IconButton, TextField, Dialog, useTheme } from "@mui/material"
import { PlayArrow, Star, StarBorder, Add, Close } from "@mui/icons-material"

// Initial videos data
const initialVideos = [
  {
    id: 1,
    title: "EAGLES DOMINATE CHIEFS! SUPER BOWL 58 RECAP & WHAT'S NEXT FOR 2026?",
    description:
      "The Philadelphia Eagles completely dominated the Kansas City Chiefs in Super Bowl 58, putting an end to Mahomes' reign and securing their long-awaited revenge! In this video, we break down how the Eagles controlled the game—winning the battle at the ...",
    thumbnail: "/placeholder.svg?height=400&width=700&text=Eagles",
    duration: "8:44",
    date: "15 Mar 2025",
    featured: true,
    youtubeId: "dQw4w9WgXcQ", // Example YouTube ID
    favorite: false,
  },
  {
    id: 2,
    title: "The Eagles vs Chiefs pre-superbowl analysis & picks",
    description:
      "Our expert analysts break down the upcoming Super Bowl matchup between the Eagles and Chiefs. Get our predictions and betting insights before the big game.",
    thumbnail: "/placeholder.svg?height=400&width=700&text=Chiefs",
    duration: "10:06",
    date: "9 Feb 2025",
    featured: false,
    youtubeId: "dQw4w9WgXcQ", // Example YouTube ID
    favorite: false,
  },
  {
    id: 3,
    title: "NBA Playoffs 2025: Lakers vs Celtics Game 7 Analysis",
    description:
      "Breaking down the epic Game 7 between the Lakers and Celtics in the 2025 NBA Finals. We analyze key plays and turning points that decided the championship.",
    thumbnail: "/placeholder.svg?height=400&width=700&text=NBA",
    duration: "12:18",
    date: "22 Mar 2025",
    featured: false,
    youtubeId: "dQw4w9WgXcQ", // Example YouTube ID
    favorite: false,
  },
  {
    id: 4,
    title: "Premier League Title Race: Arsenal vs Man City Showdown",
    description:
      "The Premier League title comes down to a final day showdown between Arsenal and Manchester City. We analyze both teams' form and what to expect.",
    thumbnail: "/placeholder.svg?height=400&width=700&text=Premier",
    duration: "9:32",
    date: "20 Mar 2025",
    featured: false,
    youtubeId: "dQw4w9WgXcQ", // Example YouTube ID
    favorite: false,
  },
]

function Videos() {
  const theme = useTheme()
  const [videos, setVideos] = useState(initialVideos)
  const [openDialog, setOpenDialog] = useState(false)
  const [newVideo, setNewVideo] = useState({
    title: "",
    description: "",
    youtubeUrl: "",
    thumbnail: "",
  })
  const [errors, setErrors] = useState({})
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [playingVideo, setPlayingVideo] = useState(null)

  // Featured video is the first one marked as featured
  const featuredVideo = videos.find((video) => video.featured) || videos[0]

  const handleOpenDialog = () => {
    setOpenDialog(true)
    setErrors({})
    setNewVideo({
      title: "",
      description: "",
      youtubeUrl: "",
      thumbnail: "",
    })
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewVideo({
      ...newVideo,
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

  const extractYoutubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const validateForm = () => {
    const newErrors = {}

    if (!newVideo.title.trim()) {
      newErrors.title = "Title is required"
    }

    if (!newVideo.description.trim()) {
      newErrors.description = "Description is required"
    }

    if (!newVideo.youtubeUrl.trim()) {
      newErrors.youtubeUrl = "YouTube URL is required"
    } else {
      const youtubeId = extractYoutubeId(newVideo.youtubeUrl)
      if (!youtubeId) {
        newErrors.youtubeUrl = "Invalid YouTube URL"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      const youtubeId = extractYoutubeId(newVideo.youtubeUrl)

      // Create new video object
      const newVideoObj = {
        id: videos.length + 1,
        title: newVideo.title,
        description: newVideo.description,
        thumbnail:
          newVideo.thumbnail ||
          `/placeholder.svg?height=400&width=700&text=${encodeURIComponent(newVideo.title.substring(0, 10))}`,
        duration: "00:00", // This would normally be fetched from the YouTube API
        date: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
        featured: false,
        youtubeId: youtubeId,
        favorite: false,
      }

      // Add to videos array
      setVideos([...videos, newVideoObj])
      handleCloseDialog()
    }
  }

  const toggleFavorite = (id) => {
    setVideos(videos.map((video) => (video.id === id ? { ...video, favorite: !video.favorite } : video)))
  }

  const handleWatchNow = (video) => {
    setPlayingVideo(video)
  }

  const closeVideoPlayer = () => {
    setPlayingVideo(null)
  }

  return (
    <Box sx={{ width: "100vw", minHeight: "100vh", bgcolor: "#000000", pb: 8 }}>
      {/* Video Player Dialog */}
      <Dialog
        open={!!playingVideo}
        onClose={closeVideoPlayer}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: "#000000",
            color: "white",
            borderRadius: 2,
            overflow: "hidden",
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={closeVideoPlayer}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              color: "white",
              bgcolor: "rgba(0,0,0,0.5)",
              zIndex: 10,
              "&:hover": {
                bgcolor: "rgba(0,0,0,0.7)",
              },
            }}
          >
            <Close />
          </IconButton>

          <Box sx={{ pt: "56.25%", position: "relative" }}>
            {playingVideo && (
              <iframe
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
                src={`https://www.youtube.com/embed/${playingVideo.youtubeId}?autoplay=1`}
                title={playingVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </Box>

          <Box sx={{ p: 3 }}>
            {playingVideo && (
              <>
                <Typography variant="h5" sx={{ mb: 1, fontWeight: "bold" }}>
                  {playingVideo.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {playingVideo.description}
                </Typography>
              </>
            )}
          </Box>
        </Box>
      </Dialog>

      {/* Featured Video Section */}
      <Box
        sx={{
          width: "100%",
          px: { xs: 2, md: 4 },
          pt: 4,
          pb: 6,
        }}
      >
        <Container maxWidth="xl" disableGutters>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              bgcolor: "#111111",
              borderRadius: 2,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {/* Left content */}
            <Box
              sx={{
                p: 4,
                width: { xs: "100%", md: "40%" },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: "bold",
                  mb: 2,
                  fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2rem" },
                }}
              >
                {featuredVideo.title}
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {featuredVideo.description}
              </Typography>

              <Button
                startIcon={<PlayArrow />}
                variant="outlined"
                sx={{
                  color: "#00BFFF",
                  borderColor: "#00BFFF",
                  borderRadius: 28,
                  px: 3,
                  py: 1,
                  width: "fit-content",
                  "&:hover": {
                    borderColor: "#00BFFF",
                    bgcolor: "rgba(0, 191, 255, 0.1)",
                  },
                }}
                onClick={() => handleWatchNow(featuredVideo)}
              >
                Watch Now
              </Button>
            </Box>

            {/* Right image */}
            <Box
              sx={{
                width: { xs: "100%", md: "60%" },
                position: "relative",
                cursor: "pointer",
              }}
              onClick={() => handleWatchNow(featuredVideo)}
            >
              <Box
                component="img"
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              {/* ACE logo overlay */}
              <Typography
                sx={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "1.5rem",
                }}
              >
                ACE
              </Typography>

              {/* Duration overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  bgcolor: "rgba(0,0,0,0.7)",
                  color: "white",
                  px: 1,
                  py: 0.5,
                  borderRadius: 1,
                  fontSize: "0.8rem",
                }}
              >
                {featuredVideo.duration}
              </Box>

              {/* Play button overlay */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  bgcolor: "rgba(0,0,0,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: 0.8,
                  transition: "opacity 0.2s",
                  "&:hover": {
                    opacity: 1,
                  },
                }}
              >
                <PlayArrow sx={{ fontSize: 40, color: "white" }} />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Latest Videos Section */}
      <Container maxWidth="xl">
        <Box sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", md: "2.5rem" },
                fontWeight: "bold",
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              LATEST VIDEOS
            </Typography>

            <Typography variant="body1" color="text.secondary">
              Your ultimate guide to the sports world, featuring in-depth coverage of football, tennis, basketball, and
              NFL.
            </Typography>
          </Box>

          <Button
            startIcon={<Add />}
            variant="contained"
            color="primary"
            onClick={handleOpenDialog}
            sx={{
              borderRadius: 2,
              px: 2,
              py: 1,
              display: { xs: "none", md: "flex" },
            }}
          >
            Add Video
          </Button>
        </Box>

        {/* Mobile Add Button */}
        <Box sx={{ mb: 3, display: { xs: "flex", md: "none" }, justifyContent: "center" }}>
          <Button
            startIcon={<Add />}
            variant="contained"
            color="primary"
            onClick={handleOpenDialog}
            sx={{
              borderRadius: 2,
              px: 2,
              py: 1,
            }}
          >
            Add Video
          </Button>
        </Box>

        {/* Videos Grid */}
        <Grid container spacing={3}>
          {videos
            .filter((video) => !video.featured)
            .map((video) => (
              <Grid item xs={12} sm={6} md={4} key={video.id}>
                <Box
                  sx={{
                    bgcolor: "#111111",
                    borderRadius: 2,
                    overflow: "hidden",
                    height: "100%",
                    border: "1px solid rgba(255,255,255,0.1)",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  {/* Video Thumbnail */}
                  <Box
                    sx={{
                      position: "relative",
                      cursor: "pointer",
                      paddingTop: "56.25%", // 16:9 aspect ratio
                    }}
                    onClick={() => handleWatchNow(video)}
                  >
                    <Box
                      component="img"
                      src={video.thumbnail}
                      alt={video.title}
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />

                    {/* ACE logo overlay */}
                    <Typography
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "1.5rem",
                      }}
                    >
                      ACE
                    </Typography>

                    {/* Duration overlay */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 16,
                        right: 16,
                        bgcolor: "rgba(0,0,0,0.7)",
                        color: "white",
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        fontSize: "0.8rem",
                      }}
                    >
                      {video.duration}
                    </Box>

                    {/* Play button overlay */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        bgcolor: "rgba(0,0,0,0.7)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: 0.8,
                        transition: "opacity 0.2s",
                        "&:hover": {
                          opacity: 1,
                        },
                      }}
                    >
                      <PlayArrow sx={{ fontSize: 30, color: "white" }} />
                    </Box>
                  </Box>

                  {/* Video Info */}
                  <Box sx={{ p: 2 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: "bold",
                          fontSize: "1.1rem",
                          lineHeight: 1.3,
                          mb: 1,
                          flex: 1,
                        }}
                      >
                        {video.title}
                      </Typography>

                      <IconButton
                        size="small"
                        onClick={() => toggleFavorite(video.id)}
                        sx={{ color: video.favorite ? "#00BFFF" : "white" }}
                      >
                        {video.favorite ? <Star /> : <StarBorder />}
                      </IconButton>
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {video.date}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
        </Grid>
      </Container>

      {/* Add Video Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: "#0a0a14",
            color: "white",
            borderRadius: 2,
            overflow: "hidden",
            boxShadow: "0 0 30px rgba(0,191,255,0.2)",
            border: "1px solid rgba(0,191,255,0.1)",
          },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, minHeight: "500px" }}>
          {/* Left side - Preview */}
          <Box
            sx={{
              width: { xs: "100%", md: "45%" },
              bgcolor: "#050510",
              p: 3,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "#00BFFF" }}>
              Video Preview
            </Typography>

            <Box
              sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}
            >
              {newVideo.youtubeUrl && extractYoutubeId(newVideo.youtubeUrl) ? (
                <Box sx={{ width: "100%", position: "relative", pt: "56.25%", mb: 2 }}>
                  <iframe
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: 0,
                      borderRadius: "8px",
                    }}
                    src={`https://www.youtube.com/embed/${extractYoutubeId(newVideo.youtubeUrl)}`}
                    title="Video Preview"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </Box>
              ) : (
                <Box
                  sx={{
                    width: "100%",
                    height: "200px",
                    borderRadius: 2,
                    bgcolor: "#0d0d1a",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    border: "1px dashed rgba(255,255,255,0.2)",
                    mb: 2,
                  }}
                >
                  <PlayArrow sx={{ fontSize: 40, color: "rgba(255,255,255,0.3)", mb: 1 }} />
                  <Typography variant="body2" color="text.secondary" align="center">
                    Enter a YouTube URL to see preview
                  </Typography>
                </Box>
              )}

              <Box sx={{ width: "100%" }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    color: newVideo.title ? "white" : "rgba(255,255,255,0.3)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {newVideo.title || "Video Title"}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    color: newVideo.description ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)",
                  }}
                >
                  {newVideo.description || "Video description will appear here..."}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                How it will appear on the videos page:
              </Typography>

              <Box
                sx={{
                  bgcolor: "#111111",
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                  transform: "scale(0.9)",
                  transformOrigin: "center left",
                }}
              >
                {/* Mini card preview */}
                <Box sx={{ position: "relative", pt: "56.25%" }}>
                  <Box
                    component="img"
                    src={newVideo.thumbnail || "/placeholder.svg?height=200&width=350&text=Thumbnail"}
                    alt="Thumbnail preview"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />

                  <Typography
                    sx={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "0.8rem",
                    }}
                  >
                    ACE
                  </Typography>

                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 8,
                      right: 8,
                      bgcolor: "rgba(0,0,0,0.7)",
                      color: "white",
                      px: 0.5,
                      py: 0.25,
                      borderRadius: 0.5,
                      fontSize: "0.6rem",
                    }}
                  >
                    00:00
                  </Box>
                </Box>

                <Box sx={{ p: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: "bold",
                      fontSize: "0.8rem",
                      lineHeight: 1.2,
                      mb: 0.5,
                      color: "white",
                    }}
                  >
                    {newVideo.title || "Video Title"}
                  </Typography>

                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: "0.6rem" }}>
                    {new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right side - Form */}
          <Box sx={{ width: { xs: "100%", md: "55%" }, p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                Add New Video
              </Typography>

              <IconButton onClick={handleCloseDialog} sx={{ color: "rgba(255,255,255,0.7)" }}>
                <Close />
              </IconButton>
            </Box>

            <Box component="form" sx={{ mt: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5, color: "#00BFFF", fontWeight: "bold" }}>
                Video Title*
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter a descriptive title"
                name="title"
                value={newVideo.title}
                onChange={handleInputChange}
                variant="outlined"
                error={!!errors.title}
                helperText={errors.title}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.05)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.07)",
                    },
                  },
                }}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0,191,255,0.3)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00BFFF",
                      borderWidth: 1,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                    py: 1.5,
                  },
                }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5, color: "#00BFFF", fontWeight: "bold" }}>
                YouTube URL*
              </Typography>
              <TextField
                fullWidth
                placeholder="https://www.youtube.com/watch?v=..."
                name="youtubeUrl"
                value={newVideo.youtubeUrl}
                onChange={handleInputChange}
                variant="outlined"
                error={!!errors.youtubeUrl}
                helperText={errors.youtubeUrl || "Paste the full YouTube URL of the video"}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.05)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.07)",
                    },
                  },
                  startAdornment: (
                    <Box
                      component="svg"
                      viewBox="0 0 24 24"
                      sx={{
                        width: 20,
                        height: 20,
                        mr: 1,
                        color: "red",
                      }}
                    >
                      <path
                        d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"
                        fill="currentColor"
                      />
                    </Box>
                  ),
                }}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0,191,255,0.3)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00BFFF",
                      borderWidth: 1,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                    py: 1.5,
                  },
                }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5, color: "#00BFFF", fontWeight: "bold" }}>
                Description*
              </Typography>
              <TextField
                fullWidth
                placeholder="Provide a detailed description of the video content"
                name="description"
                value={newVideo.description}
                onChange={handleInputChange}
                variant="outlined"
                multiline
                rows={4}
                error={!!errors.description}
                helperText={errors.description}
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.05)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.07)",
                    },
                  },
                }}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0,191,255,0.3)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00BFFF",
                      borderWidth: 1,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                  },
                }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5, color: "#00BFFF", fontWeight: "bold" }}>
                Custom Thumbnail URL (optional)
              </Typography>
              <TextField
                fullWidth
                placeholder="https://example.com/image.jpg"
                name="thumbnail"
                value={newVideo.thumbnail}
                onChange={handleInputChange}
                variant="outlined"
                helperText="Leave empty to use auto-generated thumbnail"
                InputProps={{
                  sx: {
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.05)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.07)",
                    },
                  },
                  startAdornment: (
                    <Box
                      component="svg"
                      viewBox="0 0 24 24"
                      sx={{
                        width: 20,
                        height: 20,
                        mr: 1,
                        color: "rgba(255,255,255,0.5)",
                      }}
                    >
                      <path
                        d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-7l-3 3.72L9 13l-3 4h12l-4-5z"
                        fill="currentColor"
                      />
                    </Box>
                  ),
                }}
                sx={{
                  mb: 4,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "rgba(255,255,255,0.1)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0,191,255,0.3)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00BFFF",
                      borderWidth: 1,
                    },
                  },
                  "& .MuiInputBase-input": {
                    color: "white",
                    py: 1.5,
                  },
                  "& .MuiFormHelperText-root": {
                    color: "rgba(255,255,255,0.5)",
                  },
                }}
              />

              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 2 }}>
                <Button
                  onClick={handleCloseDialog}
                  variant="outlined"
                  sx={{
                    color: "white",
                    borderColor: "rgba(255,255,255,0.3)",
                    borderRadius: 2,
                    px: 3,
                    "&:hover": {
                      borderColor: "rgba(255,255,255,0.5)",
                      bgcolor: "rgba(255,255,255,0.05)",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  color="primary"
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    fontWeight: "bold",
                    boxShadow: "0 4px 10px rgba(0,191,255,0.3)",
                    "&:hover": {
                      boxShadow: "0 6px 15px rgba(0,191,255,0.4)",
                    },
                  }}
                >
                  Add Video
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}

export default Videos

