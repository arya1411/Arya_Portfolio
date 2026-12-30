const path = window.location.pathname.replace(/\/+$/, '')

// Keep each entry paired with its own CSS dependencies in the production build.
const entries = import.meta.glob(['./professional.tsx', './creative/main.tsx'])
const professional = path === '/professional' || path === '/intro'
void entries[professional ? './professional.tsx' : './creative/main.tsx']()

