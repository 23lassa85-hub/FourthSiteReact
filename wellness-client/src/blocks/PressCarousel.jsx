import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { siteImages } from '../imageCatalog'
import styles from './PressCarousel.module.scss'

const pressEntries = [
  {
    text: '"Miracle pills. The days of taking a cocktail of hit and miss vitamins are over."',
    logo: siteImages.pressBadgeOne,
  },
  {
    text: '"Your one stop solution to feeling energised and focused."',
    logo: siteImages.pressBadgeTwo,
  },
  {
    text: '"A revelation. Not just about looking better and feeling better. LYMA is about real health benefits."',
    logo: siteImages.pressBadgeThree,
  },
  {
    text: '"Experts are queuing up to praise LYMA."',
    logo: siteImages.pressBadgeFour,
  },
  {
    text: '"The A-list secret health hack."',
    logo: siteImages.pressBadgeFive,
  },
]

export default function PressCarousel() {
  return (
    <section className={styles.pressSection}>
      <div className={styles.carouselShell}>
        <div className={styles.carouselViewport}>
          <Swiper
            slidesPerView={3.2}
            slidesPerGroup={1}
            spaceBetween={0}
            centeredSlides={false}
            loop={true}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            breakpoints={{
              400: { slidesPerView: 1.3, slidesPerGroup: 1 },
              600: { slidesPerView: 2.2, slidesPerGroup: 1 },
              800: { slidesPerView: 3.2, slidesPerGroup: 1 },
            }}
          >
            {pressEntries.map(({ text, logo }, index) => (
              <SwiperSlide key={index}>
                <div className={styles.quoteCard}>
                  <p>{text}</p>
                  <img src={logo} alt="" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
