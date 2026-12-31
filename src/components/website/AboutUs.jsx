import { Button, Container, Typography } from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import { Link as RouterLink } from 'react-router-dom'

function AboutUs() {
  return (
    <main className="about-page">
      <Container maxWidth="md">
        <Typography className="eyebrow" component="p">A little about us</Typography>
        <Typography className="about-title" component="h1">
          Everyday should feel a little more <span>special.</span>
        </Typography>
        <Typography className="about-copy">
          Goodfinds started with a simple idea: the things we use every day can be
          thoughtful, useful, and joyful without costing a fortune. We seek out
          well-made pieces with a point of view, then bring them together in one
          happy place.
        </Typography>
        <Typography className="about-copy">
          From cozy corners at home to small upgrades for life on the go, every
          find is picked to earn its place in your everyday. Thanks for being here
          and making room for a little more good.
        </Typography>
        <Button
          className="primary-button"
          component={RouterLink}
          to="/"
          startIcon={<ArrowBackRoundedIcon />}
          variant="contained"
        >
          Back to the shop
        </Button>
      </Container>
    </main>
  )
}

export default AboutUs
