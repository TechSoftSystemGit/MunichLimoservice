import type {Metadata} from 'next';
import {Header,Footer} from '@/components/ui';
import ConversionTracking from '@/components/ConversionTracking';
import './globals.css';
export const metadata:Metadata={applicationName:'Munich Limo Service',icons:{icon:'/favicon.svg'},verification:{google:'XmQEqfZUVzbninJQTMLn4uRhmQroxLkUc2kCNScd6b4'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="de"><body><div className="site-shell"><Header/><ConversionTracking/>{children}<Footer/></div></body></html>}
