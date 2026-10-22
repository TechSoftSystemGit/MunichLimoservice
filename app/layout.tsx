import type {Metadata} from 'next';
import {Header,Footer} from '@/components/ui';
import './globals.css';
export const metadata:Metadata={applicationName:'MRD Drive',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="de"><body><div className="site-shell"><Header/>{children}<Footer/></div></body></html>}
