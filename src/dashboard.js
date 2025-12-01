import React from 'react';
import ReactECharts from 'echarts-for-react';
import './dashboard.css';

const atRiskArrRenewalOption = {
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['0-30 days', '31-60 days', '61-90 days', '91-180 days', '181+ days']
  },
  yAxis: {
    type: 'value',
    axisLabel: { formatter: '${value}' }
  },
  series: [
    {
      name: 'At-Risk ARR',
      type: 'bar',
      data: [120000, 80000, 50000, 30000, 20000],
      itemStyle: {
        color: '#e67e22'
      },
      barWidth: '40%'
    }
  ]
};


const churnMetrics = [
  { title: 'Current ARR', value: '$5,000,000', subtitle: 'Annual Recurring Revenue' },
  { title: 'Churn Rate', value: '3.2%', subtitle: 'Last 30 days' },
  { title: 'Net Revenue Retention', value: '112%', subtitle: 'Year to date' },
  { title: 'Customers at Risk', value: '42', subtitle: 'Predicted to churn next month' },
  { title: 'Expansion Revenue', value: '$250,000', subtitle: 'Last quarter' },
  { title: 'Contraction Revenue', value: '$50,000', subtitle: 'Last quarter' },
  { title: 'New Customers', value: '18', subtitle: 'Last month' },
  { title: 'Lost Customers', value: '6', subtitle: 'Last month' }
];

// Sample ARR and Churn data for chart
const arrChurnOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['ARR', 'Churn Rate'] },
  xAxis: { type: 'category', data: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'] },
  yAxis: [
    { type: 'value', name: 'ARR', min: 4000000, max: 5200000, axisLabel: { formatter: '${value}' } },
    { type: 'value', name: 'Churn Rate', min: 2, max: 4, axisLabel: { formatter: '{value}%' } }
  ],
  series: [
    {
      name: 'ARR',
      type: 'line',
      data: [4800000, 4900000, 4950000, 5000000, 5050000, 5000000],
      yAxisIndex: 0,
      smooth: true,
      lineStyle: { color: '#228B22' }
    },
    {
      name: 'Churn Rate',
      type: 'line',
      data: [3.8, 3.5, 3.3, 3.2, 3.1, 3.2],
      yAxisIndex: 1,
      smooth: true,
      lineStyle: { color: '#e67e22' }
    }
  ]
};

// Current ARR vs Predicted Churn ARR (Next 6 Months)
const arrVsChurnOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['Current ARR', 'Predicted Churn ARR'] },
  xAxis: { type: 'category', data: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'] },
  yAxis: { type: 'value', min: 4700000, max: 5100000, axisLabel: { formatter: '${value}' } },
  series: [
    {
      name: 'Current ARR',
      type: 'line',
      data: [5000000, 5000000, 5000000, 5000000, 5000000, 5000000],
      smooth: true,
      lineStyle: { color: '#228B22' }
    },
    {
      name: 'Predicted Churn ARR',
      type: 'line',
      data: [4984000, 4968000, 4952000, 4936000, 4920000, 4904000], // Assuming 0.32% churn per month
      smooth: true,
      lineStyle: { color: '#e74c3c' }
    }
  ]
};

// Sample customers at risk table data
const customersAtRisk = [
  { name: 'Acme Corp', mrr: '$2,000', health: 'Low', lastActivity: '2025-11-10' },
  { name: 'Beta LLC', mrr: '$1,500', health: 'Medium', lastActivity: '2025-11-15' },
  { name: 'Gamma Inc', mrr: '$1,200', health: 'Low', lastActivity: '2025-11-05' },
  { name: 'Delta Ltd', mrr: '$900', health: 'Low', lastActivity: '2025-11-01' }
];

const PredictiveChurnDashboard = () => (
  <div className="dashboard-background">
    <div className="dashboard-carousel">
      <h2>Predictive Churn KPIs</h2>
      <div className="dashboard-metrics">
        {(() => {
          const rows = [];
          for (let i = 0; i < churnMetrics.length; i += 4) {
            const rowMetrics = churnMetrics.slice(i, i + 4);
            rows.push(
              <div className="metrics-row" key={i}>
                {rowMetrics.map((metric, idx) => (
                  <div className="metric-card" key={idx}>
                    <div className="metric-title">{metric.title}</div>
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-subtitle">{metric.subtitle}</div>
                  </div>
                ))}
              </div>
            );
          }
          return rows;
        })()}
      </div>
      <div className="dashboard-section">
        <h3>ARR & Churn Trend</h3>
        <ReactECharts option={arrChurnOption} style={{ height: 320, width: '100%' }} />
      </div>
      <div className="dashboard-section">
        <h3>Current ARR vs Predicted Churn ARR (Next 6 Months)</h3>
        <ReactECharts option={arrVsChurnOption} style={{ height: 320, width: '100%' }} />
      </div>
      <div className="dashboard-section">
        <h3>At-Risk ARR by Renewal Window</h3>
        <ReactECharts option={atRiskArrRenewalOption} style={{ height: 320, width: '100%' }} />
      </div>
      <div className="dashboard-section">
        <h3>Customers at Risk</h3>
        <table className="risk-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>MRR</th>
              <th>Health</th>
              <th>Last Activity</th>
            </tr>
          </thead>
          <tbody>
            {customersAtRisk.map((c, idx) => (
              <tr key={idx}>
                <td>{c.name}</td>
                <td>{c.mrr}</td>
                <td>{c.health}</td>
                <td>{c.lastActivity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default PredictiveChurnDashboard;