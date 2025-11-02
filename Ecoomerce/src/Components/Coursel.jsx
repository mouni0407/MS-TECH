import React, { Component } from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';

class DemoCarousel extends Component {
  render() {
    return (
      <>
        <div>
          <Carousel
            showThumbs={false}
            showIndicators={false}
            showArrows={false}
            infiniteLoop={true}
            interval={1000}
            autoPlay={true}
            showStatus={false}
            stopOnHover={false}
            onSwipeMove={true}
            
          >
            <div>
              <img
                className='h-[690px] w-full object-cover'
                src='/1.jpg'
                alt='Happy couple shopping together'
              />
            </div>

            <div>
              <img
                className='h-[690px] w-full object-cover'
                src="/5.png"
                alt='Supermarket cart on blue background'
              />
            </div>

            <div>
              <img
                className='h-[690px] w-full object-cover'
                src="/3.jpg"
                alt='Supermarket cart on blue background'
              />
            </div>
          </Carousel>
        </div>
      </>
    );
  }
}

export default DemoCarousel;
