import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';

import Header from '@components/header';
import Footer from '@components/footer';
import Navbar from '@components/navbar';
import Marquee from '@components/marquee';

export default component$(() => {
  return (
    <>
      <div class="container mx-auto">
        <Header />
        <Navbar />
        <Marquee />
      </div>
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
