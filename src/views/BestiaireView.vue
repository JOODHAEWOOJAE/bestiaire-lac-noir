<script setup>
import CreaturesList from '../components/CreaturesList.vue'
import FavoritesAside from '../components/FavoritesAside.vue'
</script>

<template>
    <main class="mx-auto max-w-6xl px-4 py-10">
        <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
            <CreaturesList />
            <FavoritesAside />
        </section>
    </main>
</template>