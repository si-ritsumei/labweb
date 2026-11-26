var mySwiper1 = new Swiper('.swiper1', {
	spaceBetween: 10,
	navigation: {
		nextEl: '.next1',
		prevEl: '.prev1'
	}
});

var mySwiper2 = new Swiper('.swiper2', {
    spaceBetween: 10,
    slidesPerView: 3
});

if (mySwiper1.el && mySwiper2.el) {
    mySwiper1.on('slideChange', function () {
        mySwiper2.slideTo(mySwiper1.activeIndex);
    });

    mySwiper2.on('tap', function () {
        if (mySwiper2.clickedIndex !== undefined) {
            mySwiper1.slideTo(mySwiper2.clickedIndex);
        }
    });
}