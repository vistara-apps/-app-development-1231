import { useState } from 'react'
import { Eye, Code, Settings, Save, Plus } from 'lucide-react'

const ErrorPageBuilder = () => {
  const [activeTemplate, setActiveTemplate] = useState('404')
  const [viewMode, setViewMode] = useState('preview')
  const [templates, setTemplates] = useState({
    '404': {
      title: 'Page Not Found',
      message: 'Sorry, the content you\'re looking for isn\'t available right now.',
      cta: 'Browse Popular Content',
      widgets: ['trailer', 'watchlist'],
      customCss: ''
    },
    '503': {
      title: 'Service Temporarily Unavailable',
      message: 'We\'re working to restore service. Please try again in a few minutes.',
      cta: 'Notify Me When Back',
      widgets: ['retry', 'newsletter'],
      customCss: ''
    },
    '500': {
      title: 'Something Went Wrong',
      message: 'We\'re experiencing technical difficulties. Our team has been notified.',
      cta: 'Contact Support',
      widgets: ['retry'],
      customCss: ''
    }
  })

  const errorTypes = ['404', '503', '500', 'maintenance']
  const availableWidgets = [
    { id: 'trailer', name: 'Featured Trailer', description: 'Show a popular trailer or preview' },
    { id: 'watchlist', name: 'Add to Watchlist', description: 'Let users save content for later' },
    { id: 'retry', name: 'Retry Button', description: 'Allow users to try their action again' },
    { id: 'newsletter', name: 'Newsletter Signup', description: 'Capture email for updates' }
  ]

  const PreviewPane = () => (
    <div className="bg-bg rounded-lg p-8 border-2 border-dashed border-surface">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="text-6xl font-bold text-accent mb-4">{activeTemplate}</div>
        <h1 className="text-2xl font-bold text-text-primary">
          {templates[activeTemplate]?.title}
        </h1>
        <p className="text-text-secondary">
          {templates[activeTemplate]?.message}
        </p>
        
        {/* Widgets */}
        <div className="space-y-4">
          {templates[activeTemplate]?.widgets.includes('trailer') && (
            <div className="bg-surface p-4 rounded-lg">
              <div className="aspect-video bg-bg rounded mb-2 flex items-center justify-center">
                <span className="text-text-secondary">🎬 Featured Trailer</span>
              </div>
              <p className="text-sm text-text-secondary">Watch: Popular Series Episode 1</p>
            </div>
          )}
          
          {templates[activeTemplate]?.widgets.includes('newsletter') && (
            <div className="bg-surface p-4 rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">Get Notified</h3>
              <div className="flex space-x-2">
                <input type="email" placeholder="Enter your email" className="input flex-1" />
                <button className="btn-primary">Subscribe</button>
              </div>
            </div>
          )}
        </div>

        <button className="btn-primary">
          {templates[activeTemplate]?.cta}
        </button>
      </div>
    </div>
  )

  const CodePane = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">Custom CSS</label>
        <textarea 
          className="input w-full h-32 font-mono text-sm"
          placeholder="/* Add your custom styles here */"
          value={templates[activeTemplate]?.customCss || ''}
          onChange={(e) => {
            setTemplates(prev => ({
              ...prev,
              [activeTemplate]: {
                ...prev[activeTemplate],
                customCss: e.target.value
              }
            }))
          }}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">HTML Template</label>
        <textarea 
          className="input w-full h-40 font-mono text-sm"
          value={`<!DOCTYPE html>
<html>
<head>
  <title>${templates[activeTemplate]?.title}</title>
  <style>/* Custom CSS */</style>
</head>
<body>
  <div class="error-page">
    <h1>${templates[activeTemplate]?.title}</h1>
    <p>${templates[activeTemplate]?.message}</p>
    <button>${templates[activeTemplate]?.cta}</button>
  </div>
</body>
</html>`}
          readOnly
        />
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Error Page Builder</h1>
          <p className="text-text-secondary mt-1">Create and customize branded error pages</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Plus size={20} />
            <span>New Template</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Save size={20} />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Template Selector */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <h3 className="font-semibold text-text-primary mb-4">Error Types</h3>
            <div className="space-y-2">
              {errorTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveTemplate(type)}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                    activeTemplate === type
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                  }`}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Settings Panel */}
          <div className="card p-4 mt-4">
            <h3 className="font-semibold text-text-primary mb-4">Template Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Title</label>
                <input 
                  type="text" 
                  className="input w-full"
                  value={templates[activeTemplate]?.title || ''}
                  onChange={(e) => {
                    setTemplates(prev => ({
                      ...prev,
                      [activeTemplate]: {
                        ...prev[activeTemplate],
                        title: e.target.value
                      }
                    }))
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                <textarea 
                  className="input w-full h-20"
                  value={templates[activeTemplate]?.message || ''}
                  onChange={(e) => {
                    setTemplates(prev => ({
                      ...prev,
                      [activeTemplate]: {
                        ...prev[activeTemplate],
                        message: e.target.value
                      }
                    }))
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Call to Action</label>
                <input 
                  type="text" 
                  className="input w-full"
                  value={templates[activeTemplate]?.cta || ''}
                  onChange={(e) => {
                    setTemplates(prev => ({
                      ...prev,
                      [activeTemplate]: {
                        ...prev[activeTemplate],
                        cta: e.target.value
                      }
                    }))
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          {/* View Mode Tabs */}
          <div className="flex space-x-1 mb-6">
            <button
              onClick={() => setViewMode('preview')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'preview'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Eye size={20} />
              <span>Preview</span>
            </button>
            <button
              onClick={() => setViewMode('code')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'code'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Code size={20} />
              <span>Code</span>
            </button>
          </div>

          {/* Content */}
          <div className="card p-6">
            {viewMode === 'preview' ? <PreviewPane /> : <CodePane />}
          </div>

          {/* Widgets Panel */}
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Available Widgets</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableWidgets.map((widget) => (
                <div key={widget.id} className="p-4 border border-surface/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text-primary">{widget.name}</h4>
                    <input
                      type="checkbox"
                      checked={templates[activeTemplate]?.widgets.includes(widget.id)}
                      onChange={(e) => {
                        setTemplates(prev => ({
                          ...prev,
                          [activeTemplate]: {
                            ...prev[activeTemplate],
                            widgets: e.target.checked
                              ? [...(prev[activeTemplate]?.widgets || []), widget.id]
                              : (prev[activeTemplate]?.widgets || []).filter(w => w !== widget.id)
                          }
                        }))
                      }}
                      className="h-4 w-4 text-primary bg-surface border-surface/50 rounded focus:ring-primary/50 focus:ring-2"
                    />
                  </div>
                  <p className="text-sm text-text-secondary">{widget.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ErrorPageBuilder