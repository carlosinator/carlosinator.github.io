import Layout, { ExternalLink } from '../components/Layout'

// Newest first.
const updates = [
  {
    date: '2026-03-01',
    title: 'Research at Chai Discovery',
    content: <>Moved back to San Francisco and <ExternalLink href="https://www.nytimes.com/2026/07/14/business/dealbook/chai-discovery-ai-drug-development.html">joined Chai</ExternalLink> as a researcher to work on generative models for antibody design.</>,
  },
  {
    date: '2025-09-30',
    title: 'Research Internship at Ligo',
    content: <>I spent the summer in San Francisco with the wonderful people at <ExternalLink href="https://research.ligo.bio/posts/building-artios/">Ligo Biosciences</ExternalLink> working on generative models in biology.</>,
  },
  {
    date: '2025-07-02',
    title: 'TABASCO: Making Molecules Faster and Better',
    content: <>We train a SOTA model for molecule generation without equivariance. Presented at GenBio @ ICML 2025 and published in TMLR. (<ExternalLink href="https://arxiv.org/abs/2507.00899">arxiv</ExternalLink>)</>,
  },
  {
    date: '2025-06-12',
    title: 'AI x Bio Unconference in San Francisco',
    content: <>A friend and I organized an <ExternalLink href="https://www.linkedin.com/posts/soo-jeongkim_had-so-much-fun-hosting-a-roundtable-featuring-activity-7343243699935473665-Zv9E">AI for Bio unconference</ExternalLink> with John Jumper, Sam Rodriques, and Simon Kohl!</>,
  },
  {
    date: '2024-08-29',
    title: 'Next Level Message-Passing with Hierarchical Support Graphs',
    content: <>We introduce <ExternalLink href="https://arxiv.org/abs/2406.15852">hierarchical support graphs</ExternalLink>, a fast alternative to graph transformers. Best Paper Award at MLG 2024. (<ExternalLink href="https://arxiv.org/abs/2406.15852">arxiv</ExternalLink>)</>,
  },
  {
    date: '2024-04-28',
    title: '1st Place @ ETH Datathon 2024',
    content: <>Our team won the <ExternalLink href="https://www.linkedin.com/posts/analytics-club-eth_three-intense-days-of-datathon-2024-and-activity-7191099942159953920-ByMV/">ETH Datathon 2024</ExternalLink> predicting energy consumption with time series data.</>,
  },
  // Hidden entries, uncomment to show again:
  // {
  //   date: '2023-11-15',
  //   title: 'Automated Policy Analysis with the OECD',
  //   content: <>We took part in the two month long <ExternalLink href="https://github.com/dvdblk/hack4good-oecd">Hack4Good</ExternalLink> program at ETH to automate policy analysis for the OECD with data extraction, trend analysis and a web tool.</>,
  // },
  // {
  //   date: '2023-03-03',
  //   title: 'Scholarship',
  //   content: <>Was awarded the merit scholarship from the German Academic Scholarship Foundation.</>,
  // },
  // {
  //   date: '2023-07-01',
  //   title: 'Pixel Life',
  //   content: <>A very small project that shows <ExternalLink href="https://github.com/carlosinator/pixel-life">genetic algorithms and plantoid evolution</ExternalLink> with nice visuals.</>,
  // },
]

export default function Timeline() {
  return (
    <Layout title="carlos · timeline">
      <h1 className="sr-only">Timeline</h1>
      <ul className="mx-auto max-w-[500px] list-disc space-y-12 text-gray-600">
        {updates.map(({ date, title, content }) => (
          <li key={date}>
            <h2 className="text-gray-900">{title}</h2>
            <p>{content}</p>
          </li>
        ))}
      </ul>
    </Layout>
  )
}
