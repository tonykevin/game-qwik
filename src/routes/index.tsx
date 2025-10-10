import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';

import Footer from '@components/footer';

export default component$(() => {
  return (
    <>
      <header>
        <div class="container mx-auto">
          <a href="#" class="text-3xl font-bold text-green-500">
            GAMER
          </a>
        </div>
      </header>
      <Footer />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Game',
  meta: [
    {
      name: 'description',
      content: 'Game news',
    },
  ],
};
