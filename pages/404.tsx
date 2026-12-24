import Layout, { ExternalLink } from '../components/Layout'

export default function Custom404() {
  return (
    <Layout title="carlos · 404" centered>
      <h1 className="mb-4">404: not a page :/</h1>
      <p>
        but here is a <ExternalLink href="https://www.janestreet.com/puzzles/current-puzzle/">puzzle</ExternalLink>
      </p>
    </Layout>
  )
}
