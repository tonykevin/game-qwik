import { component$ } from '@builder.io/qwik';

import LeftContainer from '@components/footer/left-container';
import CenterContainer from '@components/footer/center-container';
import RightContainer from '@components/footer/right-container';
import Copyright from '@components/footer/copyright';

export default component$(() => {
  return (
    <footer class="c-footer">
      <div class="c-footer__container">
        <LeftContainer />
        <CenterContainer />
        <RightContainer />
      </div>
      <Copyright />
    </footer>
  );
});
