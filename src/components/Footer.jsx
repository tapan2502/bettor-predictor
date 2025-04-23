"use client"

import { useState } from "react"
import { Box, Container, Typography, Grid, Link, TextField, Button, IconButton, useTheme } from "@mui/material"
import { Facebook, Telegram, Instagram, YouTube, SupportAgent } from "@mui/icons-material"
import TwitterIcon from "@mui/icons-material/Twitter"
import { Link as RouterLink } from "react-router-dom"

function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState("")
  const theme = useTheme()

  const handleSubscribe = (e) => {
    e.preventDefault()
    console.log("Subscribing email:", email)
    // Add subscription logic here
    setEmail("")
  }

  const footerSections = [
    {
      title: "Betting tools",
      links: [
        { name: "Bet Calculator", url: "#" },
        { name: "Odds Converter", url: "#" },
        { name: "Margin Calculator", url: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Previews", url: "/previews" },
        { name: "Videos", url: "/videos" },
        { name: "Sportsbooks", url: "/sportsbooks" },
        { name: "Terminology", url: "#" },
        { name: "Tutorials", url: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Results", url: "/results" },
        { name: "Pricing", url: "/pricing" },
        { name: "Contact", url: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms and Conditions", url: "#" },
        { name: "Safer Gambling Policy", url: "#" },
        { name: "Privacy Policy", url: "#" },
        { name: "Cookie Policy", url: "#" },
      ],
    },
  ]

  const paymentMethods = [
    { name: "Apple Pay", image: "/placeholder.svg?height=30&width=40&text=ApplePay" },
    { name: "Google Pay", image: "/placeholder.svg?height=30&width=40&text=GPay" },
    { name: "Mastercard", image: "/placeholder.svg?height=30&width=40&text=MC" },
    { name: "Revolut", image: "/placeholder.svg?height=30&width=40&text=Revolut" },
    { name: "Visa", image: "/placeholder.svg?height=30&width=40&text=Visa" },
  ]

  const socialLinks = [
    { icon: <Facebook />, url: "#", label: "Facebook" },
    { icon: <Telegram />, url: "#", label: "Telegram" },
    { icon: <Instagram />, url: "#", label: "Instagram" },
    { icon: <TwitterIcon />, url: "#", label: "Twitter" },
    { icon: <YouTube />, url: "#", label: "YouTube" },
  ]

  return (
    <Box component="footer" sx={{ bgcolor: "background.default", pt: 6, pb: 3 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Company info and newsletter */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3, display: "flex", alignItems: "center" }}>
              <Box
                component="img"
                src="/logo.png"
                alt="ACE PICKS Logo"
                sx={{
                  height: 40,
                  width: "auto",
                  mb: 2,
                }}
              />
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Ace Picks is your ultimate destination for expert betting tips, AI-driven predictions, and comprehensive
              sports analytics.
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Powered by 8+ years of data and cutting-edge technology, we help you make smarter, more informed betting
              decisions.
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              18+ Gambling Aware
            </Typography>

            <Typography variant="h6" sx={{ mb: 1 }}>
              Stay up to date
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              The latest news, articles, and resources, sent to your inbox weekly.
            </Typography>

            <Box component="form" onSubmit={handleSubscribe} sx={{ display: "flex", mb: 4 }}>
              <TextField
                fullWidth
                placeholder="Enter your email"
                variant="outlined"
                size="small"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  mr: 1,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    bgcolor: "background.paper",
                  },
                }}
              />
              <Button type="submit" variant="contained" color="primary" sx={{ minWidth: "120px" }}>
                Subscribe
              </Button>
            </Box>
          </Grid>

          {/* Footer navigation sections */}
          {footerSections.map((section) => (
            <Grid item xs={6} sm={3} md={2} key={section.title}>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
                {section.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
                {section.links.map((link) => (
                  <Box component="li" key={link.name} sx={{ mb: 1 }}>
                    <Link
                      component={RouterLink}
                      to={link.url}
                      color="text.secondary"
                      underline="hover"
                      sx={{
                        fontSize: "0.875rem",
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {link.name}
                    </Link>
                  </Box>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom section with copyright, social links and payment methods */}
        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "center", md: "center" },
            gap: 2,
          }}
        >
          {/* Copyright */}
          <Typography variant="body2" color="text.secondary">
            © Copyright {currentYear} Ace Picks. All Rights Reserved.
          </Typography>

          {/* Social links */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {socialLinks.map((social, index) => (
              <IconButton
                key={index}
                component="a"
                href={social.url}
                aria-label={social.label}
                sx={{
                  color: "text.secondary",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Box>

          {/* Payment methods */}
          <Box sx={{ display: "flex", gap: 1 }}>
            {paymentMethods.map((method, index) => (
              <Box
                key={index}
                component="img"
                src={method.image}
                alt={method.name}
                sx={{ height: 24, width: "auto" }}
              />
            ))}
          </Box>
        </Box>

        {/* Support button */}
        <Box
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 1000,
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<SupportAgent />}
            sx={{
              borderRadius: 28,
              px: 2,
              py: 1,
            }}
          >
            Support
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer

