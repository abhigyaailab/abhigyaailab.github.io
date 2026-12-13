import PageHero from '../components/PageHero'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <PageHero
      label="404"
      title="Page not found"
      intro="The page you were looking for does not exist or has moved."
    >
      <Button to="/">Go to the home page</Button>
      <Button to="/contact/" variant="secondary">
        Contact us
      </Button>
    </PageHero>
  )
}
