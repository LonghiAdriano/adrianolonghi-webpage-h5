import { Hero } from '@/components/home/hero'
import { Convictions } from '@/components/home/convictions'
import { News } from '@/components/home/news'
import { Contact } from '@/components/home/contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Convictions />
      <News />
      <Contact />
    </>
  )
}
