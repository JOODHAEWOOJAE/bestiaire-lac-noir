<script setup>
import { storeToRefs } from 'pinia'
import { useCreatureStore } from '@/stores/creatures'

const store = useCreatureStore()

const { typeFilter } = storeToRefs(store)
const { setTypeFilter } = store

const types = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']
</script>

<template>
    <div class="mb-8 flex flex-wrap items-center gap-4 border-y-2 border-papier/20 bg-abysse/70 p-4">
        <label
            for="type-filter"
            class="font-display text-xl tracking-widest text-ocre"
        >
            Filtrer par type
        </label>

        <select
            id="type-filter"
            :value="typeFilter"
            @change="setTypeFilter($event.target.value)"
            class="border-2 border-papier/50 bg-lac px-4 py-2 font-display text-lg tracking-widest text-papier focus:border-ocre focus:outline-none"
        >
            <option value="Tous">Tous les types</option>

            <option
                v-for="type in types"
                :key="type"
                :value="type"
            >
                {{ type }}
            </option>
        </select>
    </div>
</template>