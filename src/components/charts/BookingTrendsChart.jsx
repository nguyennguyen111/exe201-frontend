import React from 'react'

export default function BookingTrendsChart({ data }) {
  const max = Math.max(...data, 1)
  const height = 260
  const chartWidth = 600
  const padding = 40
  const step = (chartWidth - padding * 2) / 11

  const points = data
    .map((v, i) => {
      const x = padding + i * step
      const y = height - padding - (v / max) * 150
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div
      className="
        bg-slate-900 border border-slate-800 rounded-xl p-5 shadow text-gray-200 w-full
        hover:shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1
        transition-all duration-300
      "
    >
      {/* TIÊU ĐỀ */}
      <div className="text-xs uppercase tracking-wide text-gray-400 mb-3">
        Xu hướng đặt lịch (12 tháng)
      </div>

      <svg width="100%" height={height}>
        {/* Đường biểu diễn */}
        <polyline
          fill="none"
          stroke="#f97316"
          strokeWidth="3"
          points={points}
        />

        {/* Điểm dữ liệu */}
        {data.map((v, i) => {
          const x = padding + i * step
          const y = height - padding - (v / max) * 150

          return (
            <g key={i}>
              <circle cx={x} cy={y} r={4} fill="#f97316" />
              <text
                x={x}
                y={y - 8}
                textAnchor="middle"
                fontSize="10"
                fill="#e2e8f0"
              >
                {v}
              </text>
            </g>
          )
        })}

        {/* Tháng */}
        {data.map((_, i) => {
          const x = padding + i * step
          return (
            <text
              key={i}
              x={x}
              y={height - 10}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {
                [
                  'Th1',
                  'Th2',
                  'Th3',
                  'Th4',
                  'Th5',
                  'Th6',
                  'Th7',
                  'Th8',
                  'Th9',
                  'Th10',
                  'Th11',
                  'Th12'
                ][i]
              }
            </text>
          )
        })}
      </svg>
    </div>
  )
}
