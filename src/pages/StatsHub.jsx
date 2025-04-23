import { Box, Container, Typography } from "@mui/material"

function StatsHub() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Stats Hub
        </Typography>
        <Typography variant="body1">This page will display comprehensive sports statistics and data.</Typography>
      </Box>
    </Container>
  )
}

export default StatsHub

