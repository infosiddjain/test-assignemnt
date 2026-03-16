
import 'antd/dist/reset.css'

export const metadata = {
  title: 'Knowledge Graph',
  description: 'Assignment Graph'
}

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
