const swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    speed: 600,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
    },
});