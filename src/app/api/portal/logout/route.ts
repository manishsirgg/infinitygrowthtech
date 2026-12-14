import {NextResponse} from 'next/server';
import {sameOrigin} from '@/lib/admin-auth';
import {CLIENT_COOKIE} from '@/lib/portal-auth';
export async function POST(request:Request){if(!sameOrigin(request))return NextResponse.json({error:'Forbidden'},{status:403});const r=NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});r.cookies.set(CLIENT_COOKIE,'',{path:'/',maxAge:0,httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production'});return r;}
