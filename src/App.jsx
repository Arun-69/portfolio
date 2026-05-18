import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ConfigProvider, theme } from 'antd'
import { AnimatePresence, motion } from 'framer-motion'
import LoadingScreen from './components/animations/LoadingScreen.jsx'
import CustomCursor from './components/common/CustomCursor.jsx'
import ScrollProgress from './components/common/ScrollProgress.jsx'
import ScrollToTop from './components/common/ScrollToTop.jsx'
import Navbar from './components/layout/Navbar.jsx'

// Lazy load pages - 0 to 100 real loading!
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'

const antdTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
   colorPrimary: '#6c63ff',
    colorBgBase: '#060612',
    colorBgContainer: '#111128',
    colorBgElevated: '#0d0d1f',
    colorBorder: '#1e1e3a',
    colorText: '#e2e2f0',
    colorTextSecondary: '#7a7a9d',
    borderRadius: 10,
    fontFamily: "'DM Sans', sans-serif",
  },
}

// Page transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -24 }}
    transition={{
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
}}
  >
    {children}
  </motion.div>
)

// Lazy page loading fallback with real 0→100 counter


function App() {
  const [appLoading, setAppLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <ConfigProvider theme={antdTheme}>
      {appLoading && <LoadingScreen onComplete={() => setAppLoading(false)} />}
      {!appLoading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <ScrollToTop />
          <Navbar />
  <AnimatePresence mode="wait">
  <Routes location={location} key={location.pathname}>
    <Route
  path="/"
  element={
    <PageWrapper key="home">
      <HomePage />
    </PageWrapper>
  }
/>

<Route
  path="/about"
  element={
    <PageWrapper key="about">
      <AboutPage />
    </PageWrapper>
  }
/>

<Route
  path="/projects"
  element={
    <PageWrapper key="projects">
      <ProjectsPage />
    </PageWrapper>
  }
/>
  </Routes>
</AnimatePresence>
        </>
      )}
    </ConfigProvider>
  )
}

export default App
