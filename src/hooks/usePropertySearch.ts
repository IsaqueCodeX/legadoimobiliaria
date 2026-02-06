import { create } from 'zustand';

interface PropertyFilters {
    location: string;
    type: string;
    priceRange: string;
}

interface PropertySearchStore {
    filters: PropertyFilters;
    setFilter: (filterName: keyof PropertyFilters, value: string) => void;
    resetFilters: () => void;
    hasActiveFilters: () => boolean;
}

const initialFilters: PropertyFilters = {
    location: '',
    type: '',
    priceRange: '',
};

export const usePropertySearch = create<PropertySearchStore>((set, get) => ({
    filters: initialFilters,

    setFilter: (filterName, value) =>
        set((state) => ({
            filters: { ...state.filters, [filterName]: value }
        })),

    resetFilters: () => set({ filters: initialFilters }),

    hasActiveFilters: () => {
        const { filters } = get();
        return filters.location !== '' || filters.type !== '' || filters.priceRange !== '';
    },
}));

// Property data structure
export interface Property {
    name: string;
    price: string;
    location: string;
    type: string;
    priceValue: number;
    image: string;
    beds: number;
    area: number;
    parking: number;
}

// Filter properties based on current filters
export const filterProperties = (properties: Property[], filters: PropertyFilters): Property[] => {
    return properties.filter((property) => {
        // Location filter
        if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
            return false;
        }

        // Type filter
        if (filters.type) {
            const typeMatch = {
                'casa': ['mansão', 'villa', 'residência', 'casa'],
                'apartamento': ['penthouse', 'apartamento'],
                'cobertura': ['cobertura', 'duplex'],
                'terreno': ['terreno'],
            }[filters.type.toLowerCase()];

            if (typeMatch && !typeMatch.some(t => property.name.toLowerCase().includes(t))) {
                return false;
            }
        }

        // Price range filter
        if (filters.priceRange) {
            const ranges: Record<string, [number, number]> = {
                '2-5': [2000000, 5000000],
                '5-10': [5000000, 10000000],
                '10-20': [10000000, 20000000],
                '20+': [20000000, Infinity],
            };

            const [min, max] = ranges[filters.priceRange] || [0, Infinity];
            if (property.priceValue < min || property.priceValue > max) {
                return false;
            }
        }

        return true;
    });
};
