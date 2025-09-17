import { useState } from 'react'
import { Play, Pause, Plus, BarChart3, TrendingUp } from 'lucide-react'

const ABTesting = () => {
  const [tests, setTests] = useState([
    {
      id: 1,
      name: '404 Page CTA Test',
      status: 'running',
      errorType: '404',
      variants: [
        { name: 'Control', traffic: 50, conversions: 156, conversionRate: 12.4 },
        { name: 'Red Button', traffic: 50, conversions: 189, conversionRate: 15.1 }
      ],
      startDate: '2024-01-15',
      confidence: 94.2,
      winner: 'Red Button'
    },
    {
      id: 2,
      name: 'Maintenance Page Newsletter',
      status: 'draft',
      errorType: '503',
      variants: [
        { name: 'Control', traffic: 60, conversions: 0, conversionRate: 0 },
        { name: 'Simplified Form', traffic: 40, conversions: 0, conversionRate: 0 }
      ],
      startDate: null,
      confidence: 0,
      winner: null
    },
    {
      id: 3,
      name: 'Error Message Tone',
      status: 'completed',
      errorType: '500',
      variants: [
        { name: 'Formal', traffic: 50, conversions: 89, conversionRate: 8.9 },
        { name: 'Friendly', traffic: 50, conversions: 134, conversionRate: 13.4 }
      ],
      startDate: '2024-01-01',
      confidence: 98.7,
      winner: 'Friendly'
    }
  ])

  const [showNewTest, setShowNewTest] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'bg-green-500/10 text-green-500'
      case 'draft': return 'bg-yellow-500/10 text-yellow-500'
      case 'completed': return 'bg-blue-500/10 text-blue-500'
      default: return 'bg-gray-500/10 text-gray-500'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <Play size={16} />
      case 'draft': return <Pause size={16} />
      case 'completed': return <BarChart3 size={16} />
      default: return null
    }
  }

  const NewTestForm = () => (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Create New A/B Test</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Test Name</label>
            <input type="text" className="input w-full" placeholder="e.g., CTA Button Color Test" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Error Type</label>
            <select className="input w-full">
              <option value="404">404 - Not Found</option>
              <option value="503">503 - Service Unavailable</option>
              <option value="500">500 - Internal Server Error</option>
              <option value="maintenance">Maintenance Page</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Conversion Goal</label>
          <select className="input w-full">
            <option value="lead_capture">Lead Capture</option>
            <option value="cta_click">CTA Click</option>
            <option value="engagement">Page Engagement</option>
            <option value="recovery">User Recovery</option>
          </select>
        </div>

        <div>
          <h4 className="font-medium text-text-primary mb-3">Test Variants</h4>
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-bg rounded-lg">
              <input type="text" className="input" placeholder="Variant name" defaultValue="Control" />
              <input type="number" className="input" placeholder="Traffic %" defaultValue="50" />
              <button className="btn-secondary">Configure</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-bg rounded-lg">
              <input type="text" className="input" placeholder="Variant name" defaultValue="Variant A" />
              <input type="number" className="input" placeholder="Traffic %" defaultValue="50" />
              <button className="btn-secondary">Configure</button>
            </div>
          </div>
          <button className="btn-secondary mt-3 flex items-center space-x-2">
            <Plus size={16} />
            <span>Add Variant</span>
          </button>
        </div>

        <div className="flex space-x-3">
          <button className="btn-primary">Create Test</button>
          <button 
            className="btn-secondary"
            onClick={() => setShowNewTest(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">A/B Testing</h1>
          <p className="text-text-secondary mt-1">Optimize your error pages with data-driven experiments</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button 
            className="btn-primary flex items-center space-x-2"
            onClick={() => setShowNewTest(true)}
          >
            <Plus size={20} />
            <span>New Test</span>
          </button>
        </div>
      </div>

      {/* New Test Form */}
      {showNewTest && <NewTestForm />}

      {/* Tests List */}
      <div className="space-y-4">
        {tests.map((test) => (
          <div key={test.id} className="card p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-text-primary">{test.name}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(test.status)}`}>
                    {getStatusIcon(test.status)}
                    <span>{test.status}</span>
                  </span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-surface text-text-secondary">
                    {test.errorType}
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-text-secondary">
                  {test.startDate && <span>Started: {test.startDate}</span>}
                  {test.confidence > 0 && (
                    <span className="flex items-center space-x-1">
                      <TrendingUp size={14} />
                      <span>{test.confidence}% confidence</span>
                    </span>
                  )}
                  {test.winner && (
                    <span className="text-green-400 font-medium">Winner: {test.winner}</span>
                  )}
                </div>
              </div>
              
              <div className="mt-4 lg:mt-0 flex space-x-2">
                {test.status === 'running' && (
                  <button className="btn-secondary">
                    <Pause size={16} />
                  </button>
                )}
                {test.status === 'draft' && (
                  <button className="btn-primary">
                    <Play size={16} />
                  </button>
                )}
                <button className="btn-secondary">View Details</button>
              </div>
            </div>

            {/* Variants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {test.variants.map((variant, index) => (
                <div key={index} className="p-4 bg-bg rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-text-primary">{variant.name}</h4>
                    <span className="text-sm text-text-secondary">{variant.traffic}% traffic</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold text-primary">{variant.conversions}</p>
                      <p className="text-xs text-text-secondary">Conversions</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-text-primary">{variant.conversionRate}%</p>
                      <p className="text-xs text-text-secondary">Rate</p>
                    </div>
                  </div>

                  {/* Performance indicator */}
                  {test.winner === variant.name && (
                    <div className="mt-3 p-2 bg-green-500/10 rounded text-center">
                      <span className="text-xs font-medium text-green-400">🏆 Best Performer</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Progress bar for running tests */}
            {test.status === 'running' && test.confidence > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-sm text-text-secondary mb-1">
                  <span>Statistical Significance</span>
                  <span>{test.confidence}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${test.confidence >= 95 ? 'bg-green-400' : 'bg-primary'}`}
                    style={{ width: `${test.confidence}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Best Practices */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">A/B Testing Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-text-primary mb-2">Test Duration</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Run tests for at least 1-2 weeks</li>
              <li>• Wait for statistical significance (95%+)</li>
              <li>• Consider seasonality and traffic patterns</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-text-primary mb-2">Sample Size</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Ensure adequate sample sizes</li>
              <li>• Account for your baseline conversion rate</li>
              <li>• Higher traffic = faster results</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ABTesting