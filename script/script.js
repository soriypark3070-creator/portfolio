$(function () {
  console.log("script.js 실행됨");
  $(function () {
    const track = document.querySelector(".gsap_track");
    if (!track) return;

    // 무한 흐름용 복제
    track.innerHTML += track.innerHTML;

    const trackWidth = track.scrollWidth / 2;

    gsap.to(track, {
      x: -trackWidth,
      duration: 25,
      ease: "none",
      repeat: -1,
    });
  });

  //app_bg 스와이프 될때 배경색 바뀌기
  const bg = document.querySelector("#app_bg");
  swiper1.on("slideChange", function () {
    /* console.log('change')
    console.log(swiper1.realIndex) */
    switch (swiper1.realIndex) {
      case 0:
        bg.style.backgroundColor = "#3474EF";
        break;
      case 1:
        bg.style.backgroundColor = "#7064FF";
        break;
      case 2:
        bg.style.backgroundColor = "#006EFF";
        break;
    }
  });
});
