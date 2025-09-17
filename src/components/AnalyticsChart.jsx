import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const AnalyticsChart = ({ type }) => {
  const lineData = [
    { name: 'Jan', errors: 400, recovered: 280 },
    { name: 'Feb', errors: 300, recovered: 220 },
    { name: 'Mar', errors: 520, recovered: 380 },
    { name: 'Apr', errors: 780, recovered: 570 },
    { name: 'May', errors: 650, recovered: 480 },
    { name: 'Jun', errors: 590, recovered: 430 },
  ]

  const barData = [
    { name: '404', value: 45 },
    { name: '503', value: 28 },
    { name: '500', value: 18 },
    { name: '502', value: 9 },
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface p-3 rounded-lg border border-surface/50 shadow-modal">
          <p className="text-text-primary font-medium">{label}</p>
          {payload.map((item, index) => (
            <p key={index} className="text-sm" style={{ color: item.color }}>
              {item.name}: {item.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={lineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="name" 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="errors" 
            stroke="hsl(10 90% 55%)" 
            strokeWidth={2}
            name="Total Errors"
          />
          <Line 
            type="monotone" 
            dataKey="recovered" 
            stroke="hsl(220 77% 45%)" 
            strokeWidth={2}
            name="Recovered Users"
          />
        </LineChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={barData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis 
          dataKey="name" 
          stroke="#9CA3AF"
          fontSize={12}
        />
        <YAxis 
          stroke="#9CA3AF"
          fontSize={12}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="value" 
          fill="hsl(220 77% 45%)"
          name="Percentage"
        />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default AnalyticsChart