import { useState } from 'react'
import { Calendar, Download, Filter, TrendingUp } from 'lucide-react'
import AnalyticsChart from './AnalyticsChart'

const Analytics = () => {
  const [dateRange, setDateRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('errors')

  const metrics = [
    { id: 'errors', name: 'Total Errors', value: '12,847', change: '+12%', color: 'text-accent' },
    { id: 'leads', name: 'Leads Captured', value: '2,156', change: '+18%', color: 'text-primary' },
    { id: 'recovery', name: 'Recovery Rate', value: '73.2%', change: '+5%', color: 'text-green-400' },
    { id: 'engagement', name: 'Engagement Rate', value: '42.8%', change: '-2%', color: 'text-blue-400' }
  ]

  const errorBreakdown = [
    { type: '404', count: 5876, percentage: 45.7, trend: '+8%' },
    { type: '503', count: 3597, percentage: 28.0, trend: '+15%' },
    { type: '500', count: 2312, percentage: 18.0, trend: '-3%' },
    { type: '502', count: 1062, percentage: 8.3, trend: '+22%' }
  ]

  const topPages = [
    { url: '/video/stream-123', errors: 245, leads: 67, recovery: 78.2 },
    { url: '/series/episode-5', errors: 189, leads: 52, recovery: 71.4 },
    { url: '/api/content', errors: 156, leads: 23, recovery: 45.2 },
    { url: '/payment/process', errors: 134, leads: 89, recovery: 85.1 },
    { url: '/user/profile', errors: 98, leads: 34, recovery: 69.8 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-1">Detailed insights into your error pages and user behavior</p>
        </div>
        
        <div className="mt-4 lg:mt-0 flex flex-wrap gap-3">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="input"
          >
            <option value="1d">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Filter size={20} />
            <span>Filters</span>
          </button>
          
          <button className="btn-primary flex items-center space-x-2">
            <Download size={20} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {metrics.map((metric) => (
          <div 
            key={metric.id}
            onClick={() => setSelectedMetric(metric.id)}
            className={`card p-6 cursor-pointer transition-all duration-200 ${
              selectedMetric === metric.id ? 'ring-2 ring-primary' : 'hover:bg-surface/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">{metric.name}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
              </div>
              <TrendingUp className={`h-8 w-8 ${metric.color}`} />
            </div>
            <div className="mt-4">
              <span className={`text-sm font-medium ${
                metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.change}
              </span>
              <span className="text-sm text-text-secondary ml-1">vs previous period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">
            {metrics.find(m => m.id === selectedMetric)?.name} Trend
          </h3>
          <div className="flex space-x-2">
            <button className="btn-secondary">Daily</button>
            <button className="btn-primary">Hourly</button>
          </div>
        </div>
        <AnalyticsChart type="line" />
      </div>

      {/* Detailed Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Type Breakdown */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Error Type Breakdown</h3>
          <div className="space-y-4">
            {errorBreakdown.map((error) => (
              <div key={error.type} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    error.type === '404' ? 'bg-accent/10 text-accent' :
                    error.type === '503' ? 'bg-yellow-500/10 text-yellow-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {error.type}
                  </span>
                  <div>
                    <p className="text-text-primary font-medium">{error.count.toLocaleString()}</p>
                    <p className="text-xs text-text-secondary">{error.percentage}% of total</p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${
                  error.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {error.trend}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Error Pages */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Top Error Pages</h3>
          <div className="space-y-4">
            {topPages.map((page, index) => (
              <div key={index} className="p-3 bg-bg rounded-lg">
                <p className="text-sm font-mono text-text-primary mb-2">{page.url}</p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-accent">{page.errors}</p>
                    <p className="text-xs text-text-secondary">Errors</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-primary">{page.leads}</p>
                    <p className="text-xs text-text-secondary">Leads</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-400">{page.recovery}%</p>
                    <p className="text-xs text-text-secondary">Recovery</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-6">Conversion Funnel</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="bg-accent/10 p-6 rounded-lg mb-3">
              <p className="text-2xl font-bold text-accent">12,847</p>
              <p className="text-sm text-text-secondary">Total Errors</p>
            </div>
            <div className="h-2 bg-accent rounded-full"></div>
          </div>
          
          <div className="text-center">
            <div className="bg-primary/10 p-6 rounded-lg mb-3">
              <p className="text-2xl font-bold text-primary">9,405</p>
              <p className="text-sm text-text-secondary">Page Views</p>
            </div>
            <div className="h-2 bg-primary rounded-full"></div>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-500/10 p-6 rounded-lg mb-3">
              <p className="text-2xl font-bold text-blue-400">4,023</p>
              <p className="text-sm text-text-secondary">Engaged Users</p>
            </div>
            <div className="h-2 bg-blue-400 rounded-full"></div>
          </div>
          
          <div className="text-center">
            <div className="bg-green-500/10 p-6 rounded-lg mb-3">
              <p className="text-2xl font-bold text-green-400">2,156</p>
              <p className="text-sm text-text-secondary">Leads Captured</p>
            </div>
            <div className="h-2 bg-green-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics