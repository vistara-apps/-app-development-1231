import { 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  CheckCircle,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import AnalyticsChart from './AnalyticsChart'

const Dashboard = () => {
  const stats = [
    {
      name: 'Total Errors',
      value: '12,847',
      change: '+12%',
      changeType: 'increase',
      icon: AlertTriangle,
      color: 'text-accent'
    },
    {
      name: 'Leads Captured',
      value: '2,156',
      change: '+18%',
      changeType: 'increase',
      icon: Users,
      color: 'text-primary'
    },
    {
      name: 'Recovery Rate',
      value: '73.2%',
      change: '+5%',
      changeType: 'increase',
      icon: CheckCircle,
      color: 'text-green-400'
    },
    {
      name: 'Engagement Rate',
      value: '42.8%',
      change: '-2%',
      changeType: 'decrease',
      icon: TrendingUp,
      color: 'text-blue-400'
    }
  ]

  const recentErrors = [
    { time: '2 min ago', type: '404', url: '/video/stream-123', users: 42 },
    { time: '5 min ago', type: '503', url: '/api/content', users: 38 },
    { time: '12 min ago', type: '404', url: '/series/episode-5', users: 156 },
    { time: '18 min ago', type: '500', url: '/payment/process', users: 23 },
    { time: '25 min ago', type: '404', url: '/user/profile', users: 67 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">Monitor your error pages and user engagement</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="btn-primary">
            View All Reports
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="flex items-center mt-4">
                {stat.changeType === 'increase' ? (
                  <ArrowUp className="h-4 w-4 text-green-400 mr-1" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-red-400 mr-1" />
                )}
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-text-secondary ml-1">vs last month</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Error Trends</h3>
          <AnalyticsChart type="line" />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Engagement Distribution</h3>
          <AnalyticsChart type="bar" />
        </div>
      </div>

      {/* Recent Errors Table */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Recent Error Events</h3>
          <button className="btn-secondary mt-2 sm:mt-0">
            View All
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-surface/50">
                <th className="text-sm font-medium text-text-secondary pb-3">Time</th>
                <th className="text-sm font-medium text-text-secondary pb-3">Type</th>
                <th className="text-sm font-medium text-text-secondary pb-3">URL</th>
                <th className="text-sm font-medium text-text-secondary pb-3">Affected Users</th>
              </tr>
            </thead>
            <tbody className="space-y-3">
              {recentErrors.map((error, index) => (
                <tr key={index} className="border-b border-surface/30 last:border-0">
                  <td className="py-3 text-sm text-text-secondary">{error.time}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      error.type === '404' ? 'bg-accent/10 text-accent' :
                      error.type === '503' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {error.type}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-text-primary font-mono">{error.url}</td>
                  <td className="py-3 text-sm text-text-primary">{error.users}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard