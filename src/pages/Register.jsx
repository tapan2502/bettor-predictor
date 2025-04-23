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
  Checkbox,
  FormControlLabel,
  Link,
  Paper,
  useTheme,
  alpha,
  Grid,
} from "@mui/material"
import { Visibility, VisibilityOff, ArrowBack, Google, Check } from "@mui/icons-material"
import { Link as RouterLink } from "react-router-dom"

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [marketingAccepted, setMarketingAccepted] = useState(true)
  const theme = useTheme()

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword)
  }

  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Registration attempt with:", { email, password, termsAccepted, marketingAccepted })
    // Add registration logic here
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
          width: { xs: "90%", sm: "500px" },
          maxWidth: "500px",
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: alpha(theme.palette.background.paper, 0.8),
          backdropFilter: "blur(10px)",
          position: "relative",
          zIndex: 1,
          boxShadow: `0 10px 40px ${alpha(theme.palette.common.black, 0.2)}, 
                0 1px 3px ${alpha(theme.palette.primary.main, 0.1)}`,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          display: "flex",
          flexDirection: "column",
          maxHeight: "90vh",
        }}
      >
        <Box
          sx={{
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            pt: 3,
            pb: 2,
            px: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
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

          <Typography component="h1" variant="h5" align="center" fontWeight="bold" sx={{ mb: 0.5 }}>
            Create Account
          </Typography>

          <Typography variant="body2" color="text.secondary" align="center" sx={{ fontSize: "0.8rem" }}>
            Join thousands of bettors making smarter decisions
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, overflowY: "auto", flexGrow: 1 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600, fontSize: "0.8rem" }}>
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
              size="small"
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

          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600, fontSize: "0.8rem" }}>
              Password
            </Typography>
            <TextField
              required
              fullWidth
              name="password"
              id="password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              variant="outlined"
              size="small"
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

          <Box sx={{ mb: 4 }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600, fontSize: "0.8rem" }}>
              Confirm Password
            </Typography>
            <TextField
              required
              fullWidth
              name="confirmPassword"
              id="confirmPassword"
              placeholder="••••••••"
              type={showConfirmPassword ? "text" : "password"}
              variant="outlined"
              size="small"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle confirm password visibility"
                      onClick={handleClickShowConfirmPassword}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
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

          <Box sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  name="termsAccepted"
                  required
                  size="small"
                  icon={
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        border: `1px solid ${alpha(theme.palette.common.white, 0.3)}`,
                        borderRadius: 0.5,
                      }}
                    />
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        backgroundColor: theme.palette.primary.main,
                        borderRadius: 0.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check sx={{ fontSize: 12, color: "white" }} />
                    </Box>
                  }
                />
              }
              label={
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.75rem" }}>
                  I agree to{" "}
                  <Link href="#" underline="hover" color="primary.main">
                    Terms of Service
                  </Link>{" "}
                  & I consent that I am over 18 years old
                </Typography>
              }
            />
          </Box>

          <Box sx={{ mb: 3 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={marketingAccepted}
                  onChange={(e) => setMarketingAccepted(e.target.checked)}
                  name="marketingAccepted"
                  size="small"
                  icon={
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        border: `1px solid ${alpha(theme.palette.common.white, 0.3)}`,
                        borderRadius: 0.5,
                      }}
                    />
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        backgroundColor: theme.palette.primary.main,
                        borderRadius: 0.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check sx={{ fontSize: 12, color: "white" }} />
                    </Box>
                  }
                />
              }
              label={
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.75rem" }}>
                  I agree to receive marketing communications
                </Typography>
              }
            />
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            disabled={!termsAccepted}
            sx={{
              py: 1.2,
              borderRadius: 2,
              fontWeight: 600,
              boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
              opacity: termsAccepted ? 1 : 0.6,
              mb: 2,
            }}
          >
            Create Account
          </Button>

          <Box sx={{ display: "flex", alignItems: "center", my: 2 }}>
            <Divider sx={{ flexGrow: 1, borderColor: "rgba(255,255,255,0.1)" }} />
            <Typography variant="body2" color="text.secondary" sx={{ mx: 2, fontSize: "0.75rem" }}>
              or sign up with
            </Typography>
            <Divider sx={{ flexGrow: 1, borderColor: "rgba(255,255,255,0.1)" }} />
          </Box>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<Google />}
            size="medium"
            sx={{
              py: 1,
              borderRadius: 2,
              borderColor: alpha(theme.palette.common.white, 0.2),
              "&:hover": {
                borderColor: alpha(theme.palette.common.white, 0.3),
                backgroundColor: alpha(theme.palette.common.white, 0.05),
              },
              mb: 2,
            }}
          >
            Google
          </Button>

          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 1 }}>
            <Typography variant="body2" color="text.secondary" mr={1} sx={{ fontSize: "0.75rem" }}>
              Already have an account?
            </Typography>
            <Button
              component={RouterLink}
              to="/login"
              variant="text"
              color="primary"
              size="small"
              sx={{
                fontWeight: 600,
                p: 0,
                fontSize: "0.75rem",
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Sign In
            </Button>
          </Box>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              component={RouterLink}
              to="/"
              startIcon={<ArrowBack sx={{ fontSize: 14 }} />}
              size="small"
              sx={{
                color: "text.secondary",
                fontSize: "0.7rem",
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

      {/* Benefits section (visible on larger screens) */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          width: "350px",
          ml: 6,
          color: "white",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Typography variant="h5" fontWeight="bold" mb={4}>
          Why join ACE PICKS?
        </Typography>

        <Grid container spacing={2}>
          {[
            { title: "AI-Powered Predictions", description: "Get data-driven insights across multiple sports" },
            { title: "Expert Analysis", description: "Professional insights from industry specialists" },
            { title: "Transparent Track Record", description: "View our verified betting performance" },
            { title: "Dedicated Support", description: "24/7 assistance for all members" },
          ].map((item, index) => (
            <Grid item xs={12} key={index}>
              <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                <Box
                  sx={{
                    minWidth: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: alpha(theme.palette.primary.main, 0.15),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  <Check sx={{ color: theme.palette.primary.main, fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 0.5 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}

export default Register
