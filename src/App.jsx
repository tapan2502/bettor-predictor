import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider, CssBaseline, Box, CircularProgress } from "@mui/material"
import theme from "./theme"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

// Lazy load pages
const Home = lazy(() => import("./pages/Home"))
const Login = lazy(() => import("./pages/Login"))
const Register = lazy(() => import("./pages/Register"))
const Picks = lazy(() => import("./pages/Picks"))
const Previews = lazy(() => import("./pages/Previews"))
const StatsHub = lazy(() => import("./pages/StatsHub"))
const Sportsbooks = lazy(() => import("./pages/Sportsbooks"))
const Tools = lazy(() => import("./pages/Tools"))
const Videos = lazy(() => import("./pages/Videos"))
const Results = lazy(() => import("./pages/Results"))
const Pricing = lazy(() => import("./pages/Pricing"))

// Loading component
const LoadingFallback = () => (
  <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", width: "100vw" }}>
    <CircularProgress color="primary" />
  </Box>
)

// Layout component with Navbar and Footer
const MainLayout = ({ children }) => (
  <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", width: "100vw", overflow: "hidden" }}>
    <Navbar />
    <Box sx={{ flex: 1, width: "100%" }}>{children}</Box>
    <Footer />
  </Box>
)

// Auth Layout without Footer
const AuthLayout = ({ children }) => (
  <Box sx={{ display: "flex", flexDirection: "column", height: "100vh", width: "100vw", overflow: "hidden" }}>
    {children}
  </Box>
)

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <MainLayout>
                  <Home />
                </MainLayout>
              }
            />
            <Route
              path="/login"
              element={
                <AuthLayout>
                  <Login />
                </AuthLayout>
              }
            />
            <Route
              path="/register"
              element={
                <AuthLayout>
                  <Register />
                </AuthLayout>
              }
            />
            <Route
              path="/picks"
              element={
                <MainLayout>
                  <Picks />
                </MainLayout>
              }
            />
            <Route
              path="/previews"
              element={
                <MainLayout>
                  <Previews />
                </MainLayout>
              }
            />
            <Route
              path="/stats-hub"
              element={
                <MainLayout>
                  <StatsHub />
                </MainLayout>
              }
            />
            <Route
              path="/sportsbooks"
              element={
                <MainLayout>
                  <Sportsbooks />
                </MainLayout>
              }
            />
            <Route
              path="/tools"
              element={
                <MainLayout>
                  <Tools />
                </MainLayout>
              }
            />
            <Route
              path="/videos"
              element={
                <MainLayout>
                  <Videos />
                </MainLayout>
              }
            />
            <Route
              path="/results"
              element={
                <MainLayout>
                  <Results />
                </MainLayout>
              }
            />
            <Route
              path="/pricing"
              element={
                <MainLayout>
                  <Pricing />
                </MainLayout>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App

