<script setup>
import { storeToRefs } from 'pinia'
import { useCreatureStore } from '@/stores/creatures'

const store = useCreatureStore()

const { typeFilter, sortOrder } = storeToRefs(store)
const { setTypeFilter, setSortOrder } = store

const types = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']
</script>

<template>
    <div class="mb-8 flex flex-wrap items-center gap-4 border-y-2 border-papier/20 bg-abysse/70 p-4">

        <div class="flex flex-wrap items-center gap-3">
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

        <div class="flex flex-wrap items-center gap-3">
            <label
                for="sort-order"
                class="font-display text-xl tracking-widest text-ocre"
            >
                Trier par
            </label>

            <select
                id="sort-order"
                :value="sortOrder"
                @change="setSortOrder($event.target.value)"
                class="border-2 border-papier/50 bg-lac px-4 py-2 font-display text-lg tracking-widest text-papier focus:border-ocre focus:outline-none"
            >
                <option value="default">Ordre initial</option>
                <option value="hp-asc">PV croissants</option>
                <option value="hp-desc">PV décroissants</option>
                <option value="attack-asc">Attaque croissante</option>
                <option value="attack-desc">Attaque décroissante</option>
            </select>
        </div>

    </div>
</template>