import { component$ } from '@builder.io/qwik';

import footerSlider from '@assets/slider-footer.jpg';
import LeftContainer from '@components/footer/left-container';
import CenterContainer from '@components/footer/center-container';

export default component$(() => {
  return (
    <footer class="c-footer">
      <div class="c-footer__container">
        <LeftContainer />
        <CenterContainer />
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
      </div>
      <section class="c-footer__copyright">
        <div class="c-footer__text-container">
          copyright © 2014 Todos los derechos reservados Victor Robles web
        </div>
      </section>
    </footer>
  );
});
