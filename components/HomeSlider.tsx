'use client';

export default function HomeSlider() {
  return (
    <section id="intro">
      <div id="intro-carousel" className="owl-carousel" style={{ overflow: 'hidden' }}>
        <div className="item img-fluid" style={{ backgroundImage: "url('/img/intro-carousel/1.jpg')", backgroundRepeat: 'no-repeat' }}></div>
        <div className="item img-fluid" style={{ backgroundImage: "url('/img/intro-carousel/2.jpg')", backgroundRepeat: 'no-repeat' }}></div>
      </div>
    </section>
  );
}
