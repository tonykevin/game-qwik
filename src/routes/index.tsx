import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';

import Header from '@components/header';
import Footer from '@components/footer';

export default component$(() => {
  return (
    <>
      <Header />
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
