"use client"

import { useState } from "react"
import {
  Box,
  Typography,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  useTheme,
  alpha,
  Chip,
} from "@mui/material"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"

function HomeTrackRecord() {
  const theme = useTheme()
  const [activeButton, setActiveButton] = useState("P/L")

  // Chart data
  const profitData = [
    { month: "Mar", profit: -5 },
    { month: "Apr", profit: 5 },
    { month: "May", profit: 12 },
    { month: "Jun", profit: 25 },
    { month: "Jul", profit: 22 },
    { month: "Aug", profit: 35 },
    { month: "Sep", profit: 40 },
    { month: "Oct", profit: 30 },
    { month: "Nov", profit: 35 },
    { month: "Dec", profit: 38 },
    { month: "Jan", profit: 45 },
    { month: "Feb", profit: 55 },
    { month: "Mar", profit: 61 },
  ]

  // Table data
  const picksData = [
    {
      date: "26 Mar 2025",
      fixture: {
        team1: "Team A",
        team2: "Team B",
        logo1: "/placeholder.svg?height=24&width=24&text=A",
        logo2: "/placeholder.svg?height=24&width=24&text=B",
      },
      league: { name: "", logo: "" },
      market: "Asian Handicap",
      line: "0",
      odds: "1.90",
      stake: "2",
      result: { type: "Push", value: "0" },
    },
    {
      date: "26 Mar 2025",
      fixture: {
        team1: "Team C",
        team2: "Team D",
        logo1: "/placeholder.svg?height=24&width=24&text=C",
        logo2: "/placeholder.svg?height=24&width=24&text=D",
      },
      league: { name: "", logo: "" },
      market: "Total Goals",
      line: "Under 2.25",
      odds: "1.95",
      stake: "1",
      result: { type: "Win", value: "+0.95" },
    },
    {
      date: "25 Mar 2025",
      fixture: {
        team1: "Team E",
        team2: "Team F",
        logo1: "/placeholder.svg?height=24&width=24&text=E",
        logo2: "/placeholder.svg?height=24&width=24&text=F",
      },
      league: { name: "La Liga", logo: "/placeholder.svg?height=20&width=20&text=LL" },
      market: "Asian Handicap",
      line: "+0.5",
      odds: "1.88",
      stake: "1.5",
      result: { type: "Win", value: "+1.32" },
    },
    {
      date: "23 Mar 2025",
      fixture: {
        team1: "Team G",
        team2: "Team H",
        logo1: "/placeholder.svg?height=24&width=24&text=G",
        logo2: "/placeholder.svg?height=24&width=24&text=H",
      },
      league: { name: "", logo: "/placeholder.svg?height=20&width=20&text=BL" },
      market: "Both Teams to Score",
      line: "Yes",
      odds: "1.94",
      stake: "1",
      result: { type: "Loss", value: "-1.00" },
    },
    {
      date: "23 Mar 2025",
      fixture: {
        team1: "Team I",
        team2: "Team J",
        logo1: "/placeholder.svg?height=24&width=24&text=I",
        logo2: "/placeholder.svg?height=24&width=24&text=J",
      },
      league: { name: "La Liga", logo: "/placeholder.svg?height=20&width=20&text=LL" },
      market: "Asian Handicap",
      line: "0.0",
      odds: "2.55",
      stake: "1",
      result: { type: "Loss", value: "-1.00" },
    },
    {
      date: "22 Mar 2025",
      fixture: {
        team1: "Team K",
        team2: "Team L",
        logo1: "/placeholder.svg?height=24&width=24&text=K",
        logo2: "/placeholder.svg?height=24&width=24&text=L",
      },
      league: { name: "", logo: "" },
      market: "Total Goals",
      line: "Over 3",
      odds: "1.73",
      stake: "1",
      result: { type: "Loss", value: "-1.00" },
    },
    {
      date: "22 Mar 2025",
      fixture: {
        team1: "Team M",
        team2: "Team N",
        logo1: "/placeholder.svg?height=24&width=24&text=M",
        logo2: "/placeholder.svg?height=24&width=24&text=N",
      },
      league: { name: "NBA", logo: "/placeholder.svg?height=20&width=20&text=NBA" },
      market: "Spread",
      line: "-14",
      odds: "1.85",
      stake: "0.5",
      result: { type: "Win", value: "+0.42" },
    },
  ]

  const getResultChip = (result) => {
    let color = "#333"
    const textColor = "white"

    switch (result.type) {
      case "Win":
        color = "#00c853"
        break
      case "Loss":
        color = "#757575"
        break
      case "Push":
        color = "#9c27b0"
        break
      case "Half Loss":
        color = "#ff9800"
        break
      default:
        color = "#333"
    }

    return (
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Chip
          label={`${result.type} ${result.value}`}
          sx={{
            bgcolor: color,
            color: textColor,
            fontWeight: "medium",
            minWidth: "80px",
          }}
        />
      </Box>
    )
  }

  return (
    <Box
      sx={{
        py: 10,
        width: "100vw",
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              mb: 2,
            }}
          >
            PROVEN TRACK RECORD
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mx: "auto" }}>
            We prioritise strategy over shortcuts, helping you build a solid foundation for smarter, long-term betting
            success.
          </Typography>
        </Box>

        {/* Profit/Loss Chart */}
        <Paper
          sx={{
            p: 3,
            mb: 6,
            borderRadius: 2,
            backgroundColor: alpha(theme.palette.background.paper, 0.4),
            border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              Profit / Loss
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography variant="body1" sx={{ mr: 1 }}>
                Overall
              </Typography>
              <Typography variant="h6" color="#00c853" fontWeight="bold">
                +61.00u
              </Typography>
            </Box>
          </Box>

          <Box sx={{ height: 300, width: "100%" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profitData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.common.white, 0.1)} />
                <XAxis
                  dataKey="month"
                  stroke={alpha(theme.palette.common.white, 0.5)}
                  tick={{ fill: alpha(theme.palette.common.white, 0.7) }}
                />
                <YAxis
                  stroke={alpha(theme.palette.common.white, 0.5)}
                  tick={{ fill: alpha(theme.palette.common.white, 0.7) }}
                  domain={[-25, 75]}
                  ticks={[-25, 0, 25, 50, 75]}
                  tickFormatter={(value) => `${value}u`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: alpha(theme.palette.background.paper, 0.9),
                    borderColor: theme.palette.primary.main,
                    color: theme.palette.common.white,
                  }}
                  formatter={(value) => [`${value}u`, "Units"]}
                />
                <ReferenceLine y={0} stroke={alpha(theme.palette.common.white, 0.3)} />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke={theme.palette.primary.main}
                  strokeWidth={2}
                  dot={{
                    fill: theme.palette.primary.main,
                    stroke: theme.palette.primary.main,
                    strokeWidth: 2,
                    r: 4,
                  }}
                  activeDot={{
                    fill: theme.palette.common.white,
                    stroke: theme.palette.primary.main,
                    strokeWidth: 2,
                    r: 6,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              25 March 2024 - 26 March 2025
            </Typography>
            <Box sx={{ display: "flex" }}>
              {["P/L", "ROT", "W/L", "Win %"].map((btn) => (
                <Button
                  key={btn}
                  variant={activeButton === btn ? "contained" : "outlined"}
                  color="primary"
                  size="small"
                  onClick={() => setActiveButton(btn)}
                  sx={{
                    minWidth: "60px",
                    mx: 0.5,
                    fontSize: "0.75rem",
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                  }}
                >
                  {btn}
                </Button>
              ))}
            </Box>
          </Box>
        </Paper>

        {/* Latest Picks Table */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 2,
            backgroundColor: alpha(theme.palette.background.paper, 0.4),
            border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
          }}
        >
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 1 }}>
            Latest Picks
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Check out our results table for real-time updates on performance.
          </Typography>

          <TableContainer component={Box}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Date</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Fixture</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>League</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Market</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Line</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Odds</TableCell>
                  <TableCell sx={{ color: "text.secondary", fontWeight: "medium" }}>Stake</TableCell>
                  <TableCell align="right" sx={{ color: "text.secondary", fontWeight: "medium" }}>
                    P/L
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {picksData.map((row, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      "&:nth-of-type(odd)": {
                        backgroundColor: alpha(theme.palette.common.black, 0.2),
                      },
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.common.black, 0.3),
                      },
                    }}
                  >
                    <TableCell component="th" scope="row" sx={{ py: 1.5 }}>
                      {row.date}
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Box
                          component="img"
                          src={row.fixture.logo1}
                          alt={row.fixture.team1}
                          sx={{ width: 24, height: 24, mr: 1 }}
                        />
                        <Typography variant="body2" sx={{ mr: 1 }}>
                          vs
                        </Typography>
                        <Box
                          component="img"
                          src={row.fixture.logo2}
                          alt={row.fixture.team2}
                          sx={{ width: 24, height: 24 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      {row.league.logo && (
                        <Box
                          component="img"
                          src={row.league.logo}
                          alt={row.league.name}
                          sx={{ width: 20, height: 20 }}
                        />
                      )}
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>{row.market}</TableCell>
                    <TableCell sx={{ py: 1.5 }}>{row.line}</TableCell>
                    <TableCell sx={{ py: 1.5 }}>{row.odds}</TableCell>
                    <TableCell sx={{ py: 1.5 }}>{row.stake}</TableCell>
                    <TableCell align="right" sx={{ py: 1.5 }}>
                      {getResultChip(row.result)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 3 }}>
            <Button startIcon={<ArrowBackIcon />} disabled sx={{ color: alpha(theme.palette.common.white, 0.5) }}>
              Prev
            </Button>
            <Typography variant="body2" color="text.secondary">
              Page 1 of 37
            </Typography>
            <Button endIcon={<ArrowForwardIcon />} sx={{ color: theme.palette.common.white }}>
              Next
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default HomeTrackRecord

