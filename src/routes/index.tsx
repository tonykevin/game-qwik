import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      <h1 class="text-3xl text-blue-500 font-bold">Game</h1>
    </>
  );
});

export const head: DocumentHead = {
  title: "Game",
  meta: [
    {
      name: "description",
      content: "Game news",
    },
  ],
};
