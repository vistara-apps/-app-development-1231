import { useState } from 'react'
import { Plus, Settings, Globe, Copy, Check } from 'lucide-react'

const SiteConfig = () => {
  const [sites, setSites] = useState([
    {
      id: 1,
      name: 'StreamMax',
      url: 'streammax.com',
      status: 'active',
      errorPages: 3,
      leadsToday: 45,
      recoveryRate: 73.2
    },
    {
      id: 2,
      name: 'VideoHub',
      url: 'videohub.tv',
      status: 'active',
      errorPages: 2,
      leadsToday: 28,
      recoveryRate: 68.5
    },
    {
      id: 3,
      name: 'ContentStream',
      url: 'contentstream.net',
      status: 'inactive',
      errorPages: 1,
      leadsToday: 0,
      recoveryRate: 0
    }
  ])

  const [showNewSite, setShowNewSite] = useState(false)
  const [copiedSnippet, setCopiedSnippet] = useState(false)
  const [selectedSite, setSelectedSite] = useState(null)

  const jsSnippet = `<script>
(function(w,d,s,o,f,js,fjs){
  w['StreamGuard']=o;w[o]=w[o]||function(){
  (w[o].q=w[o].q||[]).push(arguments)};
  js=d.createElement(s),fjs=d.getElementsByTagName(s)[0];
  js.id=o;js.src=f;js.async=1;fjs.parentNode.insertBefore(js,fjs);
}(window,document,'script','sg','//cdn.streamguard.io/sg.js'));
sg('init', 'YOUR_SITE_ID');
</script>`

  const copySnippet = () => {
    navigator.clipboard.writeText(jsSnippet)
    setCopiedSnippet(true)
    setTimeout(() => setCopiedSnippet(false), 2000)
  }

  const NewSiteForm = () => (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Add New Site</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Site Name</label>
          <input type="text" className="input w-full" placeholder="My Streaming Site" />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Site URL</label>
          <input type="url" className="input w-full" placeholder="https://mysite.com" />
        </div>
        <div className="flex space-x-3">
          <button className="btn-primary">Create Site</button>
          <button 
            className="btn-secondary"
            onClick={() => setShowNewSite(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )

  const SiteDetails = ({ site }) => (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Site Configuration</h3>
        <button 
          className="btn-secondary"
          onClick={() => setSelectedSite(null)}
        >
          Back to Sites
        </button>
      </div>

      <div className="space-y-6">
        {/* Basic Settings */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-3">Basic Settings</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Site Name</label>
              <input type="text" className="input w-full" defaultValue={site.name} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Site URL</label>
              <input type="url" className="input w-full" defaultValue={`https://${site.url}`} />
            </div>
          </div>
        </div>

        {/* Branding */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-3">Branding</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Primary Color</label>
              <input type="color" className="input w-full h-12" defaultValue="#3b82f6" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Secondary Color</label>
              <input type="color" className="input w-full h-12" defaultValue="#ef4444" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-text-secondary mb-2">Logo URL</label>
            <input type="url" className="input w-full" placeholder="https://mysite.com/logo.png" />
          </div>
        </div>

        {/* JavaScript Snippet */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-3">Integration</h4>
          <p className="text-sm text-text-secondary mb-3">
            Add this snippet to your website's &lt;head&gt; section to enable StreamGuard:
          </p>
          <div className="relative">
            <pre className="bg-bg p-4 rounded-md text-xs text-text-secondary overflow-x-auto">
              {jsSnippet}
            </pre>
            <button
              onClick={copySnippet}
              className="absolute top-2 right-2 p-2 bg-surface hover:bg-surface/80 rounded-md transition-colors"
            >
              {copiedSnippet ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div className="flex space-x-3">
          <button className="btn-primary">Save Changes</button>
          <button className="btn-secondary">Test Configuration</button>
        </div>
      </div>
    </div>
  )

  if (selectedSite) {
    return <SiteDetails site={selectedSite} />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Site Configuration</h1>
          <p className="text-text-secondary mt-1">Manage your websites and StreamGuard integration</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button 
            className="btn-primary flex items-center space-x-2"
            onClick={() => setShowNewSite(true)}
          >
            <Plus size={20} />
            <span>Add Site</span>
          </button>
        </div>
      </div>

      {/* New Site Form */}
      {showNewSite && <NewSiteForm />}

      {/* Sites Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sites.map((site) => (
          <div key={site.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Globe className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{site.name}</h3>
                  <p className="text-sm text-text-secondary">{site.url}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  site.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                  {site.status}
                </span>
                <button 
                  className="p-2 hover:bg-surface/50 rounded-md transition-colors"
                  onClick={() => setSelectedSite(site)}
                >
                  <Settings size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-text-primary">{site.errorPages}</p>
                <p className="text-xs text-text-secondary">Error Pages</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{site.leadsToday}</p>
                <p className="text-xs text-text-secondary">Leads Today</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-400">{site.recoveryRate}%</p>
                <p className="text-xs text-text-secondary">Recovery Rate</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SiteConfig