import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import HeadphonesRoundedIcon from '@mui/icons-material/HeadphonesRounded'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import WatchOutlinedIcon from '@mui/icons-material/WatchOutlined'
import WeekendOutlinedIcon from '@mui/icons-material/WeekendOutlined'

const products = [
  {
    name: 'Cloud knit throw',
    category: 'Home & living',
    price: '$48',
    color: 'product-lilac',
    Icon: WeekendOutlinedIcon,
    tag: 'Bestseller',
  },
  {
    name: 'Studio headphones',
    category: 'Tech essentials',
    price: '$89',
    color: 'product-peach',
    Icon: HeadphonesRoundedIcon,
    tag: 'Just in',
  },
  {
    name: 'Everyday watch',
    category: 'Accessories',
    price: '$64',
    color: 'product-sage',
    Icon: WatchOutlinedIcon,
    tag: 'Customer fave',
  },
]

function Home({ onAddToBag }) {
  return (
    <main>
      <Box className="hero-section">
        <Container maxWidth="lg" className="hero-content">
          <Box className="hero-copy">
            <Typography className="eyebrow" component="p">A little lovely, every day</Typography>
            <Typography className="hero-title" component="h1">
              Good things for <span>your everyday.</span>
            </Typography>
            <Typography className="hero-description">
              Thoughtful finds for your home, your downtime, and everywhere in between.
              Made to be loved. Priced to make you smile.
            </Typography>
            <Button
              className="primary-button"
              component="a"
              href="#shop"
              endIcon={<ArrowForwardRoundedIcon />}
              variant="contained"
            >
              Find your new favorite
            </Button>
            <Stack className="hero-note" direction="row" spacing={1} alignItems="center">
              <FavoriteBorderRoundedIcon fontSize="small" />
              <Typography component="span">Good design, good prices, good vibes.</Typography>
            </Stack>
          </Box>
          <Box className="hero-art" aria-label="Colorful abstract shapes" role="img">
            <div className="art-sun" />
            <div className="art-orbit" />
            <div className="art-capsule" />
            <div className="art-sparkle">✳</div>
            <div className="art-caption">a brighter<br />kind of everyday</div>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" className="shop-section" id="shop">
        <Box className="section-heading">
          <Box>
            <Typography className="eyebrow" component="p">The good stuff</Typography>
            <Typography className="section-title" component="h2">Little upgrades, big joy.</Typography>
          </Box>
          <Button className="text-button" endIcon={<ArrowForwardRoundedIcon />}>
            Shop all
          </Button>
        </Box>

        <Box className="product-grid">
          {products.map(({ name, category, price, color, Icon, tag }) => (
            <Card className="product-card" elevation={0} key={name}>
              <Box className={`product-art ${color}`}>
                <Typography className="product-tag" component="span">{tag}</Typography>
                <Icon className="product-icon" aria-hidden="true" />
                <IconButton className="favorite-button" aria-label={`Save ${name} to favorites`}>
                  <FavoriteBorderRoundedIcon />
                </IconButton>
              </Box>
              <CardContent className="product-info">
                <Box>
                  <Typography className="product-category" component="p">{category}</Typography>
                  <Typography className="product-name" component="h3">{name}</Typography>
                </Box>
                <Typography className="product-price">{price}</Typography>
                <Button className="add-button" onClick={onAddToBag} variant="outlined" fullWidth>
                  Add to bag
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      <Box className="promise-strip">
        <Container maxWidth="lg" className="promise-content">
          <LocalShippingOutlinedIcon />
          <Typography component="p">Free shipping on orders over $50</Typography>
          <span className="promise-divider" />
          <Typography component="p">A little joy, delivered to your door.</Typography>
        </Container>
      </Box>
    </main>
  )
}

export default Home