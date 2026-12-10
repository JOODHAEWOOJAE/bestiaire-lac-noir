import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const DEFAULT_CREATURES = [
    {
        id: 1,
        name: 'La Chose des roseaux',
        type: 'Marais',
        hp: 40,
        attack: 12,
        defense: 6,
        legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
        isFavorite: false,
    },
    {
        id: 2,
        name: 'Le Veilleur du phare',
        type: 'Spectre',
        hp: 55,
        attack: 18,
        defense: 4,
        legend: "Son faisceau balaie le lac. Il cherche quelqu'un.",
        isFavorite: false,
    },
    {
        id: 3,
        name: "L'Écailleux du lac noir",
        type: 'Lac',
        hp: 80,
        attack: 25,
        defense: 15,
        legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
        isFavorite: false,
    },
    {
        id: 4,
        name: 'La Momie du grenier',
        type: 'Spectre',
        hp: 35,
        attack: 15,
        defense: 20,
        legend: 'Enroulée de bandelettes, elle attend dans la poussière.',
        isFavorite: false,
    },
    {
        id: 5,
        name: 'Le Loup-garou du brouillard',
        type: 'Bête',
        hp: 120,
        attack: 22,
        defense: 18,
        legend: "On l'entend hurler quand la brume monte du marais.",
        isFavorite: false,
    },
    {
        id: 6,
        name: 'Le Savant maudit',
        type: 'Savant',
        hp: 70,
        attack: 30,
        defense: 10,
        legend: 'Il voulait réveiller les morts. Il a réveillé pire.',
        isFavorite: false,
    },
]

const TYPES = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

function isNumberInRange(value, min, max) {
    return Number.isFinite(value) && value >= min && value <= max
}

function isValidState(data) {
    return (
        data &&
        Array.isArray(data.creatures) &&
        Number.isSafeInteger(data.nextId) &&
        data.nextId >= 7 &&
        data.creatures.every((c) =>
            c &&
            Number.isSafeInteger(c.id) &&
            c.id > 0 &&
            c.id < data.nextId &&
            typeof c.name === 'string' &&
            c.name.length >= 2 &&
            c.name.length <= 30 &&
            TYPES.includes(c.type) &&
            isNumberInRange(c.hp, 1, 200) &&
            isNumberInRange(c.attack, 0, 50) &&
            isNumberInRange(c.defense, 0, 50) &&
            typeof c.legend === 'string' &&
            c.legend.length <= 80 &&
            typeof c.isFavorite === 'boolean'
        ) &&
        new Set(data.creatures.map((c) => c.id)).size === data.creatures.length
    )
}

export const useCreatureStore = defineStore('creatures', () => {
    // ---- State ----
    const creatures = ref(structuredClone(DEFAULT_CREATURES))
    const nextId = ref(7)
    const typeFilter = ref('Tous')
    const sortOrder = ref('default')

    // ---- Getters ----
    const visibleCreatures = computed(() => {
        let result = [...creatures.value]

        if (typeFilter.value !== 'Tous') {
            result = result.filter((c) => c.type === typeFilter.value)
        }

        switch (sortOrder.value) {
            case 'hp-asc':
                return result.sort((a, b) => a.hp - b.hp)

            case 'hp-desc':
                return result.sort((a, b) => b.hp - a.hp)

            case 'attack-asc':
                return result.sort((a, b) => a.attack - b.attack)

            case 'attack-desc':
                return result.sort((a, b) => b.attack - a.attack)

            default:
                return result
        }
    })

    const favorites = computed(() =>
        creatures.value.filter((c) => c.isFavorite)
    )

    const favoritesCount = computed(() =>
        favorites.value.length
    )

    const totalHp = computed(() =>
        favorites.value.reduce((sum, c) => sum + c.hp, 0)
    )

    const totalAttack = computed(() =>
        favorites.value.reduce((sum, c) => sum + c.attack, 0)
    )

    const averageAttack = computed(() =>
        favoritesCount.value > 0
            ? totalAttack.value / favoritesCount.value
            : 0
    )

    // ---- Actions ----
    const findById = (id) => creatures.value.find((c) => c.id === id)

    function toggleFavorite(id) {
        const creature = findById(id)

        if (creature) {
            creature.isFavorite = !creature.isFavorite
        }
    }

    function banishCreature(id) {
        creatures.value = creatures.value.filter((c) => c.id !== id)
    }

    function addCreature(data) {
        creatures.value.push({
            id: nextId.value,
            name: data.name,
            type: data.type,
            hp: data.hp,
            attack: data.attack,
            defense: data.defense,
            legend: data.legend,
            isFavorite: false,
        })

        nextId.value++
    }

    function setTypeFilter(type) {
        typeFilter.value = type
    }
    function setSortOrder(order) {
        sortOrder.value = order
    }

    return {
        creatures,
        nextId,
        typeFilter,
        sortOrder,
        visibleCreatures,
        favorites,
        favoritesCount,
        totalHp,
        totalAttack,
        averageAttack,
        toggleFavorite,
        banishCreature,
        addCreature,
        setTypeFilter,
        setSortOrder,
    }
}, {
    persist: {
        key: 'bestiaire-v1',
        pick: ['creatures', 'nextId'],

        afterHydrate: ({ store }) => {
            const saved = localStorage.getItem('bestiaire-v1')

            if (saved && !isValidState(JSON.parse(saved))) {
                store.creatures = structuredClone(DEFAULT_CREATURES)
                store.nextId = 7
            }
        },
    },
})