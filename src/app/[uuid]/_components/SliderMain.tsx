import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Mousewheel, Pagination } from 'swiper/modules';
import SliderMainItem from './SliderMainItem';

import 'swiper/css';
import 'swiper/css/pagination';
import { Section } from '@/@types/Settings';

interface Props {
  section: Section
}

export default function SliderMain(props: Props) {
  const { section } = props

  return (
    <>
      {section.links?.length && ( 
        <Swiper
          className='w-full'
          spaceBetween={16}
          slidesPerView={1.3}
          pagination={{ clickable: true, dynamicBullets: true, }}
          mousewheel
          modules={[Pagination, Mousewheel]}
        >
          {section.links.map((link) => (
            <SwiperSlide key={link.id} className="flex first:ml-3 last:mr-3">
              <SliderMainItem link={link} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </>
  )
}
