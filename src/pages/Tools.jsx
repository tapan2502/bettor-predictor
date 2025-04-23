import { Box, Container, Typography } from "@mui/material"

function Tools() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Tools
        </Typography>
        <Typography variant="body1">This page will provide betting tools and calculators.</Typography>
      </Box>
    </Container>
  )
}

export default Tools

