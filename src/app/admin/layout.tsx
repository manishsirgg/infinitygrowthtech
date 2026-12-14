import type {ReactNode} from 'react';
import {AgencyNavigation} from '@/components/agency-navigation';
export default function AdminLayout({children}:{children:ReactNode}){return <><AgencyNavigation/>{children}</>}
