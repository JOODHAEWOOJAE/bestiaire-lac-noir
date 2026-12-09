<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto max-w-6xl px-4 py-5">
      <span class="block font-display text-sm tracking-[0.4em] text-algue">
        UNE SÉANCE DE MINUIT
      </span>

      <h1 class="poster-title font-title text-4xl text-ocre sm:text-5xl">
        Le Bestiaire du Lac Noir
      </h1>
    </div>
  </header>

  <RouterView />
</template>