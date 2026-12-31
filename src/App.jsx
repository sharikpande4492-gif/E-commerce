import { useState } from 'react'
import { AppBar, Badge, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { Link as RouterLink, Route, Routes } from 'react-router-dom'
import AboutUs from './components/website/AboutUs.jsx'
import Home from './components/website/Home.jsx'
import './App.css'

function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <div className="storefront">
      <AppBar className="store-header" position="static" elevation={0}>
        <Toolbar className="store-toolbar">
          <Typography className="store-logo" component={RouterLink} to="/" variant="h6">
            good<span>finds</span>
          </Typography>
          <Box className="store-nav">
            <Button component={RouterLink} to="/" color="inherit">Shop</Button>
            <Button component={RouterLink} to="/aboutus" color="inherit">Our story</Button>
          </Box>
          <IconButton aria-label={`Shopping bag, ${cartCount} items`} className="bag-button">
            <Badge badgeContent={cartCount} color="primary">
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<Home onAddToBag={() => setCartCount((count) => count + 1)} />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="*" element={<Home onAddToBag={() => setCartCount((count) => count + 1)} />} />
      </Routes>
    </div>
  )
}

export default App
