import { useRouteLoaderData } from 'react-router'

// Only hides what staff cannot do. Laravel is what refuses it.
export const useIsOwner = () => useRouteLoaderData('routes/admin/frame')?.role === 'owner'
