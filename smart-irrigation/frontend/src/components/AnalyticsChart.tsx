import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts"

const data = [

  {
    day: "Mon",
    moisture: 30
  },

  {
    day: "Tue",
    moisture: 45
  },

  {
    day: "Wed",
    moisture: 38
  },

  {
    day: "Thu",
    moisture: 50
  },

  {
    day: "Fri",
    moisture: 42
  },

  {
    day: "Sat",
    moisture: 35
  },

  {
    day: "Sun",
    moisture: 48
  }

]

function AnalyticsChart() {

  return (

    <div className="
      bg-slate-900
      mt-8
      p-8
      rounded-3xl
    ">

      <h2 className="
        text-3xl
        font-bold
        mb-6
        text-green-400
      ">
        📊 Soil Moisture Analytics
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >

        <LineChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="day"
            stroke="#94a3b8"
          />

          <YAxis
            stroke="#94a3b8"
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="moisture"
            stroke="#22c55e"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  )
}

export default AnalyticsChart