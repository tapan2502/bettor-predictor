import { Box, Typography } from "@mui/material"

function Picks() {
  return (
    <Box sx={{ width: "100vw", py: 4, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Picks
      </Typography>
      <Typography variant="body1">This page will display betting picks and recommendations.</Typography>
    </Box>
  )
}

export default Picks

