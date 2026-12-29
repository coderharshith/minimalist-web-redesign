const files = import.meta.glob('../assets/*.webp', { eager: true, import: 'default' })

export const photo = (name) => files['../assets/' + name + '.webp']
