import { Box, Container, Typography } from "@mui/material"

function Results() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Results
        </Typography>
        <Typography variant="body1">This page will display match results and outcomes.</Typography>
      </Box>
    </Container>
  )
}

export default Results

