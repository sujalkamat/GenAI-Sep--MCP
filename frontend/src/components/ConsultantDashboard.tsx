import {
  SAMPLE_ENGAGEMENTS,
  SAMPLE_UTILIZATION_TREND,
  summarizeEngagements
} from '../dashboardData'

const summary = summarizeEngagements(SAMPLE_ENGAGEMENTS)
const statusOrder = ['In progress', 'At risk', 'Completed'] as const

function ConsultantDashboard() {
  const statusCounts = statusOrder.map(status => ({
    status,
    count: SAMPLE_ENGAGEMENTS.filter(engagement => engagement.status === status).length
  }))

  return (
    <main className="consultant-dashboard">
      <style>{`
        .consultant-dashboard {
          --dashboard-ink: #1f2a24;
          --dashboard-muted: #6b7a72;
          --dashboard-border: #e3e8e0;
          --dashboard-green: #009624;
          color: var(--dashboard-ink);
          animation: fadeUp 0.35s ease both;
        }

        .dashboard-heading {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin: 8px 0 22px;
        }

        .dashboard-heading h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          line-height: 1.2;
          margin-bottom: 6px;
        }

        .dashboard-heading p {
          color: var(--dashboard-muted);
          font-size: 14px;
        }

        .sample-badge {
          border: 1px solid #d6e8d8;
          border-radius: 999px;
          background: #eef8ef;
          color: #267345;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 11px;
        }

        .dashboard-metrics {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 18px;
        }

        .dashboard-card,
        .dashboard-panel {
          background: #fff;
          border: 1px solid var(--dashboard-border);
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(31, 42, 36, 0.045);
        }

        .dashboard-card {
          padding: 20px;
          min-width: 0;
        }

        .metric-label {
          color: var(--dashboard-muted);
          font-size: 13px;
          font-weight: 600;
        }

        .metric-value {
          display: block;
          font-size: clamp(1.6rem, 3vw, 2rem);
          font-weight: 800;
          line-height: 1.2;
          margin: 9px 0 4px;
        }

        .metric-note {
          color: var(--dashboard-muted);
          font-size: 12px;
        }

        .dashboard-panels {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
          gap: 18px;
          margin-bottom: 18px;
        }

        .dashboard-panel {
          padding: 22px;
          min-width: 0;
        }

        .dashboard-panel h3 {
          font-size: 16px;
          margin-bottom: 4px;
        }

        .panel-description {
          color: var(--dashboard-muted);
          font-size: 12px;
          margin-bottom: 20px;
        }

        .trend-chart {
          height: 190px;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          align-items: end;
          gap: 12px;
          padding: 0 3px 25px;
          border-bottom: 1px solid var(--dashboard-border);
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 46px,
            #eef1ec 47px,
            transparent 48px
          );
        }

        .trend-column {
          height: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          position: relative;
        }

        .trend-bar {
          width: min(34px, 75%);
          min-height: 8px;
          border-radius: 7px 7px 2px 2px;
          background: linear-gradient(180deg, #48cf77, #009624);
          box-shadow: 0 4px 10px rgba(0, 150, 36, 0.15);
        }

        .trend-value {
          position: absolute;
          bottom: calc(var(--bar-height) + 5px);
          color: var(--dashboard-ink);
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .trend-label {
          position: absolute;
          top: calc(100% + 9px);
          color: var(--dashboard-muted);
          font-size: 10px;
          white-space: nowrap;
        }

        .status-list {
          display: grid;
          gap: 17px;
          margin-top: 25px;
        }

        .status-row {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 8px;
          align-items: center;
          font-size: 13px;
        }

        .status-label {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--status-color);
        }

        .status-track {
          grid-column: 1 / -1;
          height: 7px;
          border-radius: 99px;
          background: #f0f3ef;
          overflow: hidden;
        }

        .status-fill {
          width: var(--status-width);
          height: 100%;
          border-radius: inherit;
          background: var(--status-color);
        }

        .engagements-panel {
          overflow: hidden;
        }

        .engagements-panel .table-scroll {
          overflow-x: auto;
        }

        .engagement-table {
          border-collapse: collapse;
          width: 100%;
          margin-top: 14px;
          min-width: 620px;
        }

        .engagement-table th {
          color: var(--dashboard-muted);
          font-size: 11px;
          letter-spacing: 0.04em;
          text-align: left;
          text-transform: uppercase;
          padding: 11px 12px;
          background: #f7f9f5;
        }

        .engagement-table td {
          border-top: 1px solid #edf0eb;
          font-size: 13px;
          padding: 13px 12px;
        }

        .engagement-client {
          font-weight: 700;
        }

        .engagement-project {
          color: var(--dashboard-muted);
          display: block;
          font-size: 12px;
          margin-top: 2px;
        }

        .engagement-status {
          display: inline-flex;
          align-items: center;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 9px;
          white-space: nowrap;
          color: var(--status-text);
          background: var(--status-bg);
        }

        .utilization-cell {
          min-width: 112px;
        }

        .utilization-track {
          display: inline-block;
          vertical-align: middle;
          width: 58px;
          height: 6px;
          border-radius: 99px;
          background: #edf1ed;
          margin-right: 7px;
          overflow: hidden;
        }

        .utilization-fill {
          display: block;
          width: var(--utilization-width);
          height: 100%;
          background: var(--dashboard-green);
          border-radius: inherit;
        }

        @media (max-width: 900px) {
          .dashboard-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .dashboard-panels { grid-template-columns: 1fr; }
        }

        @media (max-width: 520px) {
          .dashboard-metrics { gap: 10px; }
          .dashboard-card, .dashboard-panel { padding: 16px; }
          .dashboard-metrics .metric-value { font-size: 1.45rem; }
          .trend-chart { gap: 5px; }
        }
      `}</style>

      <div className="dashboard-heading">
        <div>
          <h2>Consultant Dashboard</h2>
          <p>Engagement health and utilization at a glance.</p>
        </div>
        <span className="sample-badge">Illustrative sample data</span>
      </div>

      <section className="dashboard-metrics" aria-label="Consultant summary">
        <article className="dashboard-card">
          <span className="metric-label">Active engagements</span>
          <strong className="metric-value">{summary.activeEngagements}</strong>
          <span className="metric-note">Across current client work</span>
        </article>
        <article className="dashboard-card">
          <span className="metric-label">Average utilization</span>
          <strong className="metric-value">{summary.averageUtilization}%</strong>
          <span className="metric-note">Active engagements</span>
        </article>
        <article className="dashboard-card">
          <span className="metric-label">Billable hours</span>
          <strong className="metric-value">{summary.billableHoursThisWeek}</strong>
          <span className="metric-note">This week across active work</span>
        </article>
        <article className="dashboard-card">
          <span className="metric-label">Client satisfaction</span>
          <strong className="metric-value">{summary.averageClientSatisfaction}%</strong>
          <span className="metric-note">Average across active clients</span>
        </article>
      </section>

      <section className="dashboard-panels" aria-label="Consultant visualizations">
        <article className="dashboard-panel">
          <h3 id="utilization-heading">Utilization trend</h3>
          <p className="panel-description">Weekly billable utilization · last 6 weeks</p>
          <div
            className="trend-chart"
            role="img"
            aria-label={`Weekly utilization: ${SAMPLE_UTILIZATION_TREND.map(point => `${point.week} ${point.utilization}%`).join(', ')}`}
          >
            {SAMPLE_UTILIZATION_TREND.map(point => (
              <div className="trend-column" key={point.week}>
                <span className="trend-value" style={{ '--bar-height': `${point.utilization}%` } as React.CSSProperties}>
                  {point.utilization}%
                </span>
                <div className="trend-bar" style={{ height: `${point.utilization}%` }} />
                <span className="trend-label">{point.week}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <h3 id="engagement-status-heading">Engagement status</h3>
          <p className="panel-description">Current project portfolio</p>
          <div className="status-list" aria-labelledby="engagement-status-heading">
            {statusCounts.map(({ status, count }) => {
              const color = status === 'At risk' ? '#d99b18' : status === 'Completed' ? '#6d7f73' : '#009624'
              const width = SAMPLE_ENGAGEMENTS.length
                ? `${(count / SAMPLE_ENGAGEMENTS.length) * 100}%`
                : '0%'
              return (
                <div className="status-row" key={status}>
                  <span className="status-label">
                    <span className="status-dot" style={{ '--status-color': color } as React.CSSProperties} />
                    {status}
                  </span>
                  <strong>{count}</strong>
                  <div className="status-track" role="img" aria-label={`${count} ${status.toLowerCase()} engagements`}>
                    <div className="status-fill" style={{ '--status-color': color, '--status-width': width } as React.CSSProperties} />
                  </div>
                </div>
              )
            })}
          </div>
        </article>
      </section>

      <section className="dashboard-panel engagements-panel" aria-labelledby="engagements-heading">
        <h3 id="engagements-heading">Client engagements</h3>
        <p className="panel-description">Portfolio status, weekly allocation, and client feedback</p>
        <div className="table-scroll">
          <table className="engagement-table" aria-label="Client engagements">
            <thead>
              <tr>
                <th scope="col">Client / project</th>
                <th scope="col">Status</th>
                <th scope="col">Utilization</th>
                <th scope="col">Hours this week</th>
                <th scope="col">Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ENGAGEMENTS.map(engagement => {
                const statusStyles = engagement.status === 'At risk'
                  ? { '--status-text': '#8c5c00', '--status-bg': '#fff4d6' }
                  : engagement.status === 'Completed'
                    ? { '--status-text': '#54645a', '--status-bg': '#eef1ed' }
                    : { '--status-text': '#267345', '--status-bg': '#e8f6eb' }
                return (
                  <tr key={engagement.client}>
                    <td>
                      <span className="engagement-client">{engagement.client}</span>
                      <span className="engagement-project">{engagement.project}</span>
                    </td>
                    <td>
                      <span className="engagement-status" style={statusStyles as React.CSSProperties}>
                        {engagement.status}
                      </span>
                    </td>
                    <td className="utilization-cell">
                      <span className="utilization-track">
                        <span className="utilization-fill" style={{ '--utilization-width': `${engagement.utilization}%` } as React.CSSProperties} />
                      </span>
                      {engagement.utilization}%
                    </td>
                    <td>{engagement.billableHoursThisWeek}</td>
                    <td>{engagement.clientSatisfaction}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default ConsultantDashboard
