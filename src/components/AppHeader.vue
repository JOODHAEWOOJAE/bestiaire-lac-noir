<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCreatureStore } from '@/stores/creatures'

const route = useRoute()

const store = useCreatureStore()
const { favoritesCount } = storeToRefs(store)
</script>

<template>
    <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
            <RouterLink :to="{ name: 'bestiaire' }" class="block">
                <span class="block font-display text-sm tracking-[0.4em] text-algue">
                    UNE SÉANCE DE MINUIT
                </span>

                <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">
                    Le Bestiaire du Lac Noir
                </span>
            </RouterLink>

            <nav class="flex flex-wrap gap-3 font-display text-xl tracking-widest">
                <RouterLink
                    :to="{ name: 'bestiaire' }"
                    class="flex items-center gap-2 border-2 px-4 py-1"
                    :class="route.name === 'bestiaire'
                        ? 'border-ocre bg-ocre text-encre'
                        : 'border-papier/70 hover:border-ocre hover:text-ocre'"
                >
                    Bestiaire

                    <span
                        class="rounded-full bg-sang px-2 py-0.5 text-sm tracking-normal text-papier"
                        :aria-label="favoritesCount + ' favoris'"
                    >
                        ♥ {{ favoritesCount }}
                    </span>
                </RouterLink>

                <RouterLink
                    :to="{ name: 'invocation' }"
                    class="border-2 px-4 py-1"
                    :class="route.name === 'invocation'
                        ? 'border-ocre bg-ocre text-encre'
                        : 'border-papier/70 hover:border-ocre hover:text-ocre'"
                >
                    Invoquer
                </RouterLink>
            </nav>
        </div>
    </header>
</template>