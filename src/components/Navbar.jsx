"use client"

import { useState } from "react"
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import { Link as RouterLink, useLocation } from "react-router-dom"

const navItems = [
  { name: "Picks", path: "/picks" },
  { name: "Previews", path: "/previews" },
  { name: "Stats Hub", path: "/stats-hub" },
  { name: "Sportsbooks", path: "/sportsbooks" },
  { name: "Tools", path: "/tools" },
  { name: "Videos", path: "/videos" },
  { name: "Results", path: "/results" },
  { name: "Pricing", path: "/pricing" },
]

function Navbar() {
  const [anchorElNav, setAnchorElNav] = useState(null)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const location = useLocation()

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget)
  }

  const handleCloseNavMenu = () => {
    setAnchorElNav(null)
  }

  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      sx={{
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        width: "100vw",
        left: 0,
        right: 0,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", width: "100%", px: { xs: 2, md: 4 } }}>
        {/* Logo */}
        <RouterLink to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Box
            component="img"
            src="/logo.png"
            alt="ACE PICKS Logo"
            sx={{
              height: 40,
              width: "auto",
              mr: 1,
            }}
          />
        </RouterLink>

        {/* Mobile menu */}
        {isMobile && (
          <Box sx={{ display: "flex" }}>
            <IconButton
              size="large"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
              }}
            >
              {navItems.map((item) => (
                <MenuItem
                  key={item.name}
                  onClick={handleCloseNavMenu}
                  component={RouterLink}
                  to={item.path}
                  selected={location.pathname === item.path}
                >
                  <Typography textAlign="center">{item.name}</Typography>
                </MenuItem>
              ))}
              <MenuItem onClick={handleCloseNavMenu} component={RouterLink} to="/login">
                <Typography textAlign="center">Log In</Typography>
              </MenuItem>
              <MenuItem onClick={handleCloseNavMenu} component={RouterLink} to="/register">
                <Typography textAlign="center" color="primary">
                  Get Started
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        )}

        {/* Desktop navigation */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "center",
            gap: 2,
            flexGrow: 1,
            ml: 4,
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.name}
              component={RouterLink}
              to={item.path}
              sx={{
                color: location.pathname === item.path ? theme.palette.primary.main : "white",
                fontWeight: location.pathname === item.path ? "bold" : "normal",
                "&:hover": {
                  color: theme.palette.primary.main,
                  backgroundColor: "transparent",
                },
              }}
            >
              {item.name}
            </Button>
          ))}
        </Box>

        {/* Login and Get Started buttons */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
          <Button component={RouterLink} to="/login" color="inherit">
            Log In
          </Button>
          <Button component={RouterLink} to="/register" variant="contained" color="primary">
            Get Started
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar

