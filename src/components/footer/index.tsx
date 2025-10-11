import { component$ } from '@builder.io/qwik';

import LeftContainer from '@components/footer/left-container';
import CenterContainer from '@components/footer/center-container';
import RightContainer from '@components/footer/right-container';

export default component$(() => {
  return (
    <footer class="c-footer">
      <div class="c-footer__container">
        <LeftContainer />
        <CenterContainer />
        <RightContainer />
      </div>
      <section class="c-footer__copyright">
        <div class="c-footer__text-container">
          copyright © 2014 Todos los derechos reservados Victor Robles web
        </div>
      </section>
    </footer>
  );
});
