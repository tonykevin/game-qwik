import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      <h1>Game</h1>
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
