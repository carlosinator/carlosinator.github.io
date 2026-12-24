import Layout, { ExternalLink } from '../components/Layout'

export default function Home() {
  return (
    <Layout title="carlos" centered>
      <h1 className="mb-4">Hello,</h1>
      <p className="mb-6">
        I am Carlos. I think about building AI models for <em>curing all disease</em>™ and where I can
        find more food. I live in San Francisco and work as a researcher at{' '}
        <ExternalLink href="https://www.chaidiscovery.com">Chai Discovery</ExternalLink>.
      </p>
      <p className="mb-6">
        Do reach out :) especially to chat about{' '}
        <ExternalLink href="https://qntm.org/mmacevedo">strange</ExternalLink>{' '}
        <ExternalLink href="https://www.lesswrong.com/posts/JteNtoLBFZB9niiiu/the-smallest-possible-button-or-moth-traps">articles</ExternalLink>{' '}
        <ExternalLink href="https://johnsalvatier.org/blog/2017/reality-has-a-surprising-amount-of-detail">online</ExternalLink>.
      </p>
      <div className="flex gap-6">
        <ExternalLink href="https://x.com/carlos_vonessen">x</ExternalLink>
        <a href="mailto:hello@c4rlos.me">email</a>
        <ExternalLink href="https://www.linkedin.com/in/carlos-vonessen-8265571bb/">cv</ExternalLink>
        <ExternalLink href="https://scholar.google.com/citations?user=5lyYqIsAAAAJ">scholar</ExternalLink>
        <ExternalLink href="https://www.admonymous.co/carlosinator">feedback</ExternalLink>
      </div>
      <p className="mt-12">previously:</p>
      <ul className="list-['>__'] pl-4">
        <li>worked on generative models for biology at <ExternalLink href="https://research.ligo.bio/posts/building-artios/">ligo</ExternalLink></li>
        <li>wrote some ML papers (<ExternalLink href="https://arxiv.org/abs/2507.00899">1</ExternalLink>, <ExternalLink href="https://arxiv.org/abs/2406.15852">2</ExternalLink>)</li>
        <li>co-organized <ExternalLink href="https://www.linkedin.com/posts/soo-jeongkim_had-so-much-fun-hosting-a-roundtable-featuring-activity-7343243699935473665-Zv9E">this</ExternalLink> ai x bio unconference</li>
        <li>won the <ExternalLink href="https://www.linkedin.com/posts/analytics-club-eth_three-intense-days-of-datathon-2024-and-activity-7191099942159953920-ByMV/">ETH Datathon 2024</ExternalLink></li>
      </ul>
    </Layout>
  )
}
