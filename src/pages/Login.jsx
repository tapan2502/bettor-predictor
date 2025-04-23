"use client"

import { useState } from "react"
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Divider,
  Link,
  Paper,
  useTheme,
  alpha,
} from "@mui/material"
import { Visibility, VisibilityOff, ArrowBack, Google } from "@mui/icons-material"
import { Link as RouterLink } from "react-router-dom"

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const theme = useTheme()

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Login attempt with:", { email, password })
    // Add authentication logic here
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        backgroundImage:
          "radial-gradient(circle at 30% 70%, rgba(0, 191, 255, 0.1), transparent 25%), radial-gradient(circle at 70% 30%, rgba(0, 191, 255, 0.15), transparent 25%)",
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        bgcolor: "background.default",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background decoration elements */}
      <Box
        sx={{
          position: "absolute",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: alpha(theme.palette.primary.main, 0.05),
          filter: "blur(80px)",
          top: "-100px",
          right: "-100px",
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: alpha(theme.palette.primary.main, 0.03),
          filter: "blur(60px)",
          bottom: "-50px",
          left: "-50px",
          zIndex: 0,
        }}
      />

      <Paper
        elevation={24}
        sx={{
          width: { xs: "90%", sm: "450px" },
          maxWidth: "450px",
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: alpha(theme.palette.background.paper, 0.8),
          backdropFilter: "blur(10px)",
          position: "relative",
          zIndex: 1,
          boxShadow: `0 10px 40px ${alpha(theme.palette.common.black, 0.2)}, 
                      0 1px 3px ${alpha(theme.palette.primary.main, 0.1)}`,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        }}
      >
        <Box
          sx={{
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            pt: 5,
            pb: 4,
            px: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Typography variant="h5" color="primary" fontWeight="bold" mr={1}>
              ACE
            </Typography>
            <Box component="span" sx={{ fontSize: 24 }}>
              ⚡
            </Box>
            <Typography variant="h5" color="white" fontWeight="bold" ml={1}>
              PICKS
            </Typography>
          </Box>

          <Typography component="h1" variant="h4" align="center" fontWeight="bold" sx={{ mb: 1 }}>
            Welcome Back
          </Typography>

          <Typography variant="body2" color="text.secondary" align="center">
            Sign in to access your premium betting insights
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={{ p: 4 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              Email Address
            </Typography>
            <TextField
              required
              fullWidth
              id="email"
              name="email"
              placeholder="your@email.com"
              autoComplete="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.background.default, 0.5),
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.background.default, 0.7),
                  },
                  "&.Mui-focused": {
                    boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.25)}`,
                  },
                },
              }}
            />
          </Box>

          <Box sx={{ mb: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Password
              </Typography>
              <Link
                component={RouterLink}
                to="/forgot-password"
                variant="caption"
                sx={{ color: theme.palette.primary.main }}
              >
                Forgot password?
              </Link>
            </Box>
            <TextField
              required
              fullWidth
              name="password"
              id="password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.background.default, 0.5),
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.background.default, 0.7),
                  },
                  "&.Mui-focused": {
                    boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.25)}`,
                  },
                },
              }}
            />
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{
              mt: 4,
              mb: 2,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
            }}
          >
            Sign In
          </Button>

          <Divider sx={{ my: 3, color: "text.secondary", fontSize: "0.8rem" }}>or continue with</Divider>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<Google />}
            sx={{
              mb: 3,
              py: 1.5,
              borderRadius: 2,
              borderColor: alpha(theme.palette.common.white, 0.2),
              "&:hover": {
                borderColor: alpha(theme.palette.common.white, 0.3),
                backgroundColor: alpha(theme.palette.common.white, 0.05),
              },
            }}
          >
            Google
          </Button>

          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 2 }}>
            <Typography variant="body2" color="text.secondary" mr={1}>
              Don't have an account?
            </Typography>
            <Button
              component={RouterLink}
              to="/register"
              variant="text"
              color="primary"
              sx={{
                fontWeight: 600,
                p: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Sign Up
            </Button>
          </Box>

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button
              component={RouterLink}
              to="/"
              startIcon={<ArrowBack sx={{ fontSize: 16 }} />}
              size="small"
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                "&:hover": {
                  backgroundColor: "transparent",
                  color: theme.palette.primary.main,
                },
              }}
            >
              Back to home
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default Login

