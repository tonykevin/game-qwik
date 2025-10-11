import { component$ } from '@builder.io/qwik';
import popular1 from '@assets/popular-1.jpg';
import popular2 from '@assets/popular-2.jpg';
import popular3 from '@assets/popular-3.jpg';
import popular4 from '@assets/popular-4.jpg';
import footerSlider from '@assets/slider-footer.jpg';

export default component$(() => {
  return (
    <footer class="c-footer">
      <div class="c-footer__container">
        <section class="c-footer__left-container flex-1">
          <div class="c-footer__about">
            <h3 class="c-footer__subtitle">Sobre nosotros</h3>{' '}
            <p class="c-footer__description">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias
              doloremque fuga id laboriosam, libero numquam unde? A alias
              dolorum exercitationem fugit harum, iusto praesentium quam quos
              ratione recusandae rem, veritatis!
            </p>
          </div>
          <div class="c-footer__tags">
            <h3 class="c-footer__subtitle">Etiquetas</h3>
            <div class="c-footer__tags-container">
              <a href="#" class="c-tag">
                Aventura
              </a>{' '}
              <a href="#" class="c-tag">
                Lucha
              </a>
              <a href="#" class="c-tag">
                Plataformas
              </a>{' '}
              <a href="#" class="c-tag">
                RPG
              </a>{' '}
              <a href="#" class="c-tag">
                Mundo Libre
              </a>{' '}
              <a href="#" class="c-tag">
                Shooter
              </a>{' '}
              <a href="#" class="c-tag">
                Survival
              </a>{' '}
              <a href="#" class="c-tag">
                Aventura
              </a>{' '}
              <a href="#" class="c-tag">
                Lucha
              </a>{' '}
              <a href="#" class="c-tag">
                Plataformas
              </a>{' '}
              <a href="#" class="c-tag">
                RPG
              </a>{' '}
              <a href="#" class="c-tag">
                Mundo Libre
              </a>{' '}
              <a href="#" class="c-tag">
                Shooter
              </a>{' '}
              <a href="#" class="c-tag">
                Survival
              </a>
            </div>
          </div>
        </section>
        <section class="c-footer__center-container flex-1">
          <h3 class="c-footer__subtitle">Post populares</h3>
          <ul class="c-popular-list">
            <li class="c-popular-list__item">
              <div class="c-popular-list__image-container">
                <a class="c-popular-list__image-link" href="#">
                  <img
                    width={75}
                    height={75}
                    class="h-full w-full object-cover"
                    src={popular1}
                    alt="popular 1"
                  />
                </a>
              </div>
              <div class="c-popular-list__details grow">
                <h4 class="c-popular-list__title">Mejor juego del año</h4>
                <div class="c-popular-list__info-container">
                  <a class="c-popular-list__author" href="#">
                    Victor Robles
                  </a>
                  <div class="c-popular-list__info-meta">
                    <div class="c-popular-list__views">
                      <i class="fa-solid fa-eye"></i>{' '}
                      <span class="c-popular-list__views-number">1620</span>
                    </div>
                    <div class="c-popular-list__comments">
                      <i class="fa-solid fa-comment"></i>{' '}
                      <span class="c-popular-list__commets-number">10</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="c-popular-list__item">
              <div class="c-popular-list__image-container">
                <a class="c-popular-list__image-link" href="#">
                  <img
                    width={75}
                    height={75}
                    class="h-full w-full object-cover"
                    src={popular2}
                    alt="popular 2"
                  />
                </a>
              </div>
              <div class="c-popular-list__details grow">
                <h4 class="c-popular-list__title">Mejor juego del año</h4>
                <div class="c-popular-list__info-container">
                  <a class="c-popular-list__author" href="#">
                    Victor Robles
                  </a>
                  <div class="c-popular-list__info-meta">
                    <div class="c-popular-list__views">
                      <i class="fa-solid fa-eye"></i>{' '}
                      <span class="c-popular-list__views-number">9000</span>
                    </div>
                    <div class="c-popular-list__comments">
                      <i class="fa-solid fa-comment"></i>{' '}
                      <span class="c-popular-list__commets-number">9</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="c-popular-list__item">
              <div class="c-popular-list__image-container">
                <a class="c-popular-list__image-link" href="#">
                  <img
                    width={75}
                    height={75}
                    class="h-full w-full object-cover"
                    src={popular3}
                    alt="popular 3"
                  />
                </a>
              </div>
              <div class="c-popular-list__details grow">
                <h4 class="c-popular-list__title">Mejor juego del año</h4>
                <div class="c-popular-list__info-container">
                  <a class="c-popular-list__author" href="#">
                    Victor Robles
                  </a>
                  <div class="c-popular-list__info-meta">
                    <div class="c-popular-list__views">
                      <i class="fa-solid fa-eye"></i>{' '}
                      <span class="c-popular-list__views-number">2000</span>
                    </div>
                    <div class="c-popular-list__comments">
                      <i class="fa-solid fa-comment"></i>{' '}
                      <span class="c-popular-list__commets-number">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li class="c-popular-list__item">
              <div class="c-popular-list__image-container">
                <a class="c-popular-list__image-link" href="#">
                  <img
                    width={75}
                    height={75}
                    class="h-full w-full object-cover"
                    src={popular4}
                    alt="popular 4"
                  />
                </a>
              </div>
              <div class="c-popular-list__details grow">
                <h4 class="c-popular-list__title">Mejor juego del año</h4>
                <div class="c-popular-list__info-container">
                  <a class="c-popular-list__author" href="#">
                    Victor Robles
                  </a>
                  <div class="c-popular-list__info-meta">
                    <div class="c-popular-list__views">
                      <i class="fa-solid fa-eye"></i>{' '}
                      <span class="c-popular-list__views-number">3453</span>
                    </div>
                    <div class="c-popular-list__comments">
                      <i class="fa-solid fa-comment"></i>{' '}
                      <span class="c-popular-list__commets-number">15</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </section>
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
