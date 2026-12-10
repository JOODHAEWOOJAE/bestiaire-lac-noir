<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
    <main class="mx-auto max-w-6xl px-4 py-10">
        <section class="mx-auto max-w-xl">
            <div
                class="paper relative border-[6px] border-double border-encre p-8 text-center text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]">
                <p class="font-display text-xl tracking-[0.3em] text-sang">
                    SÉANCE ANNULÉE
                </p>

                <p class="font-title text-8xl text-sang sm:text-9xl">
                    404
                </p>

                <h1 class="font-title text-4xl text-encre">
                    Page introuvable
                </h1>

                <hr class="my-6 border-encre/30" />

                <p class="text-lg">
                    Cette page a disparu dans les profondeurs du Lac Noir...
                </p>

                <div class="my-8">
                    <span
                        class="inline-block rotate-[-6deg] border-4 border-sang px-4 py-2 font-display text-xl tracking-widest text-sang">
                        DOSSIER INTROUVABLE
                    </span>
                </div>

                <RouterLink :to="{ name: 'bestiaire' }"
                    class="inline-block border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110">
                    ← Retour au bestiaire
                </RouterLink>
            </div>
        </section>
    </main>
</template>