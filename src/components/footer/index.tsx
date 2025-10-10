import { component$ } from '@builder.io/qwik';

export default component$(() => {
  return (
    <footer class="c-footer">
      <div class="c-footer__container">
        <section class="c-footer__left-container">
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
            <div class="c-tags__container">
              <a href="#" class="c-tags__tag">
                Aventura
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Lucha
              </a>
              <a href="#" class="c-tags__tag">
                Plataformas
              </a>{' '}
              <a href="#" class="c-tags__tag">
                RPG
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Mundo Libre
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Shooter
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Survival
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Aventura
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Lucha
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Plataformas
              </a>{' '}
              <a href="#" class="c-tags__tag">
                RPG
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Mundo Libre
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Shooter
              </a>{' '}
              <a href="#" class="c-tags__tag">
                Survival
              </a>
            </div>
          </div>
        </section>
        <section class="c-footer__center-container">
          <h3 class="c-footer__subtitle c-footer__subtitle--center">
            Post populares
          </h3>
          <ul class="c-popular-list">
            <li class="c-popular-list__item">
              <div class="c-popular-list__image-container">
                <a class="c-popular-list__image-link" href="#">
                  <img
                    data-image-component="true"
                    alt="popular post 1"
                    loading="lazy"
                    decoding="async"
                    fetchpriority="auto"
                    width="75"
                    height="75"
                    class="u-full-image"
                  />{' '}
                </a>
              </div>
              <div class="c-popular-list__details">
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
                    src="/_image?href=%2F%40fs%2Fhome%2Ftony%2FProjects%2Fstyles%2Fgamer-star%2Fsrc%2Fassets%2Fpopular-2.jpg%3ForigWidth%3D75%26origHeight%3D75%26origFormat%3Djpg&amp;w=75&amp;h=75&amp;f=webp"
                    data-image-component="true"
                    alt="popular post 2"
                    loading="lazy"
                    decoding="async"
                    fetchpriority="auto"
                    width="75"
                    height="75"
                    class="u-full-image"
                  />{' '}
                </a>
              </div>
              <div class="c-popular-list__details">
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
                    src="/_image?href=%2F%40fs%2Fhome%2Ftony%2FProjects%2Fstyles%2Fgamer-star%2Fsrc%2Fassets%2Fpopular-3.jpg%3ForigWidth%3D75%26origHeight%3D75%26origFormat%3Djpg&amp;w=75&amp;h=75&amp;f=webp"
                    data-image-component="true"
                    alt="popular post 3"
                    loading="lazy"
                    decoding="async"
                    fetchpriority="auto"
                    width="75"
                    height="75"
                    class="u-full-image"
                  />{' '}
                </a>
              </div>
              <div class="c-popular-list__details">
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
                    src="/_image?href=%2F%40fs%2Fhome%2Ftony%2FProjects%2Fstyles%2Fgamer-star%2Fsrc%2Fassets%2Fpopular-4.jpg%3ForigWidth%3D75%26origHeight%3D75%26origFormat%3Djpg&amp;w=75&amp;h=75&amp;f=webp"
                    data-image-component="true"
                    alt="popular post 4"
                    loading="lazy"
                    decoding="async"
                    fetchpriority="auto"
                    width="75"
                    height="75"
                    class="u-full-image"
                  />{' '}
                </a>
              </div>
              <div class="c-popular-list__details">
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
        <section class="c-footer__right-container">
          <h3 class="c-footer__subtitle">Último post</h3>
          <div class="c-footer__slider">
            <img
              src="/_image?href=%2F%40fs%2Fhome%2Ftony%2FProjects%2Fstyles%2Fgamer-star%2Fsrc%2Fassets%2Fslider-footer.jpg%3ForigWidth%3D330%26origHeight%3D220%26origFormat%3Djpg&amp;w=330&amp;h=220&amp;f=webp"
              data-image-component="true"
              alt="footer slider"
              loading="lazy"
              decoding="async"
              fetchpriority="auto"
              width="330"
              height="220"
              class="c-footer-slider__image u-full-image"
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
