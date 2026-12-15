import PortfolioSite from '@/components/portfolio-site'
import { cms } from '@/lib/cms'

export default async function Page() {
  const homeEntry = await cms.getEntry('home', 'home')
  const projectEntries = await cms.getEntries('projects')
  const home = homeEntry?.data

  if (!home) {
    return <main className="page-width cms-empty"><h1>Portfolio content is being prepared.</h1><p>Add the home entry in the v0 CMS dashboard to publish this page.</p></main>
  }

  const projects = projectEntries.map((project) => ({
    slug: project.slug,
    title: project.data.title,
    description: project.data.description,
    status: project.data.status,
    tags: project.data.tags,
  }))

  return <PortfolioSite home={home} projects={projects} />
}
