import { component$ } from '@builder.io/qwik';
import footerSlider from '@assets/slider-footer.jpg';

export default component$(() => {
  return (
    <section class="c-footer__right-container flex-1">
      <h3 class="c-footer__subtitle">Último post</h3>
      <div class="c-footer__slider">
        <img
          width={330}
          height={220}
          class="c-footer-slider__image u-full-image"
          src={footerSlider}
          alt="popular 1"
        />
        <div class="c-footer-slider__info">
          <h4 class="c-slider__footer-category">Juegos</h4>{' '}
          <h3 class="c-slider__title">
            <a href="#" class="c-footer-slider__title-link">
              Trailer FC 24
            </a>
          </h3>
        </div>
      </div>
    </section>
  );
});
