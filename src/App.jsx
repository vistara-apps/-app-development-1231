import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import SiteConfig from './components/SiteConfig'
import ErrorPageBuilder from './components/ErrorPageBuilder'
import Analytics from './components/Analytics'
import ABTesting from './components/ABTesting'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'sites':
        return <SiteConfig />
      case 'pages':
        return <ErrorPageBuilder />
      case 'analytics':
        return <Analytics />
      case 'testing':
        return <ABTesting />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 lg:ml-64">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

export default App