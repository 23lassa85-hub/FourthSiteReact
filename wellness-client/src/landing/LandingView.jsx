import HeroBanner from '../blocks/HeroBanner'
import ProductCards from '../blocks/ProductCards'
import BrandStatement from '../blocks/BrandStatement'
import InnovationBanner from '../blocks/InnovationBanner'
import FounderStory from '../blocks/FounderStory'
import PressCarousel from '../blocks/PressCarousel'
import SiteFooter from '../blocks/SiteFooter'

export default function LandingView() {
  return (
    <>
      <HeroBanner />
      <ProductCards />
      <BrandStatement />
      <InnovationBanner />
      <FounderStory />
      <PressCarousel />
      <SiteFooter />
    </>
  )
}
