import "../styles/globals.css"
import Navbar from "../components/layout/Navbar"

export const metadata = {
 title: "FootStats",
 description: "Football statistics platform"
}

export default function RootLayout({ children }) {
 return (
  <html lang="en">
   <body>
    <Navbar />
    {children}
   </body>
  </html>
 )
}