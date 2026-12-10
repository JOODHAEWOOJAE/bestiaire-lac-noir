<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCreatureStore } from '@/stores/creatures'

const router = useRouter()
const { addCreature } = useCreatureStore()

const types = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

const form = ref({
    name: '',
    type: 'Lac',
    hp: '',
    attack: '',
    defense: '',
    legend: '',
})

const errors = ref({})

function validateForm() {
    errors.value = {}

    const data = form.value

    if (data.name.length < 2 || data.name.length > 30) {
        errors.value.name = 'Le nom doit contenir entre 2 et 30 caractères.'
    }

    if (!types.includes(data.type)) {
        errors.value.type = 'Choisissez un type valide.'
    }

    if (!Number.isFinite(data.hp) || data.hp < 1 || data.hp > 200) {
        errors.value.hp = 'Les PV doivent être compris entre 1 et 200.'
    }

    if (!Number.isFinite(data.attack) || data.attack < 0 || data.attack > 50) {
        errors.value.attack = "L'attaque doit être comprise entre 0 et 50."
    }

    if (!Number.isFinite(data.defense) || data.defense < 0 || data.defense > 50) {
        errors.value.defense = 'La défense doit être comprise entre 0 et 50.'
    }

    if (data.legend.length > 80) {
        errors.value.legend = 'La légende ne doit pas dépasser 80 caractères.'
    }

    return Object.keys(errors.value).length === 0
}

function handleSubmit() {
    if (!validateForm()) {
        return
    }

    addCreature(form.value)

    router.push({ name: 'bestiaire' })
}
</script>

<template>
    <form novalidate @submit.prevent="handleSubmit"
        class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]">
        <span
            class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang">
            DOSSIER CONFIDENTIEL
        </span>

        <div>
            <label for="nom" class="block font-display text-xl tracking-widest">
                Nom
            </label>

            <input id="nom" v-model.trim="form.name" type="text" placeholder="Ex. : L'Ombre du ponton"
                class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none" />

            <p v-if="errors.name" class="mt-1 text-base text-sang">
                ⚠ {{ errors.name }}
            </p>
        </div>

        <div>
            <label for="type" class="block font-display text-xl tracking-widest">
                Type
            </label>

            <select id="type" v-model="form.type"
                class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none">
                <option v-for="type in types" :key="type" :value="type">
                    {{ type }}
                </option>
            </select>
            <p v-if="errors.type" class="mt-1 text-base text-sang">
                ⚠ {{ errors.type }}
            </p>
        </div>

        <div class="grid grid-cols-3 gap-4">
            <div>
                <label for="pv" class="block font-display text-xl tracking-widest">
                    ♥ PV
                </label>

                <input id="pv" v-model.number="form.hp" type="number" step="any"
                    class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none" />
                <p v-if="errors.hp" class="mt-1 text-base text-sang">
                    ⚠ {{ errors.hp }}
                </p>
            </div>

            <div>
                <label for="atk" class="block font-display text-xl tracking-widest">
                    ♠ Attaque
                </label>

                <input id="atk" v-model.number="form.attack" type="number" step="any"
                    class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none" />
                <p v-if="errors.attack" class="mt-1 text-base text-sang">
                    ⚠ {{ errors.attack }}
                </p>
            </div>

            <div>
                <label for="def" class="block font-display text-xl tracking-widest">
                    ♦ Défense
                </label>

                <input id="def" v-model.number="form.defense" type="number" step="any"
                    class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none" />
                <p v-if="errors.defense" class="mt-1 text-base text-sang">
                    ⚠ {{ errors.defense }}
                </p>
            </div>
        </div>

        <div>
            <label for="legende" class="block font-display text-xl tracking-widest">
                Légende (facultatif)
            </label>

            <textarea id="legende" v-model.trim="form.legend" rows="3" placeholder="Une phrase qui fait frissonner…"
                class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"></textarea>
            <p v-if="errors.legend" class="mt-1 text-base text-sang">
                ⚠ {{ errors.legend }}
            </p>
        </div>

        <div class="flex flex-wrap items-center gap-5">
            <button type="submit"
                class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110">
                ☠ Invoquer
            </button>

            <RouterLink :to="{ name: 'bestiaire' }" class="text-encre/70 hover:text-sang">
                ← Retour au bestiaire
            </RouterLink>
        </div>
    </form>
</template>