<script setup>
import CreatureCard from './CreatureCard.vue'
import CreaturesToolbar from './CreaturesToolbar.vue'
import { storeToRefs } from 'pinia'
import { useCreatureStore } from '@/stores/creatures'

const store = useCreatureStore()

const { visibleCreatures } = storeToRefs(store)
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">
        Bestiaire
      </h1>

      <p class="font-display text-xl tracking-widest text-algue">
        {{ visibleCreatures.length }} créatures à l'affiche
      </p>
    </div>

    <CreaturesToolbar />

    <div v-if="visibleCreatures.length > 0" class="grid gap-8 sm:grid-cols-2">
      <CreatureCard v-for="creature in visibleCreatures" :key="creature.id" :creature="creature" />
    </div>

    <p v-else class="border-y-2 border-papier/20 py-8 text-center text-papier/70">
      Aucune créature à l'affiche.
    </p>
  </div>
</template>