import Navbar from '../components/Navbar/Navbar'
import Sidebar from '../components/Sidebar/Sidebar'

function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <Sidebar />
      <main>{children}</main>
    </div>
  )
}

export default DashboardLayout
