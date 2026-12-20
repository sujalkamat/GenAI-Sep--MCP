export interface ConsultantEngagement {
  client: string
  project: string
  status: 'In progress' | 'At risk' | 'Completed'
  utilization: number
  billableHoursThisWeek: number
  clientSatisfaction: number
}

export interface UtilizationPoint {
  week: string
  utilization: number
}

export const SAMPLE_ENGAGEMENTS: ConsultantEngagement[] = [
  {
    client: 'Meridian Health',
    project: 'Data Strategy',
    status: 'In progress',
    utilization: 72,
    billableHoursThisWeek: 32,
    clientSatisfaction: 94
  },
  {
    client: 'Northstar Financial',
    project: 'AI Readiness',
    status: 'At risk',
    utilization: 88,
    billableHoursThisWeek: 38,
    clientSatisfaction: 81
  },
  {
    client: 'Atlas Retail',
    project: 'Cloud Transformation',
    status: 'In progress',
    utilization: 64,
    billableHoursThisWeek: 26,
    clientSatisfaction: 97
  },
  {
    client: 'Summit Mobility',
    project: 'Process Redesign',
    status: 'Completed',
    utilization: 55,
    billableHoursThisWeek: 0,
    clientSatisfaction: 91
  }
]

export const SAMPLE_UTILIZATION_TREND: UtilizationPoint[] = [
  { week: 'Sep 8', utilization: 68 },
  { week: 'Sep 15', utilization: 72 },
  { week: 'Sep 22', utilization: 70 },
  { week: 'Sep 29', utilization: 76 },
  { week: 'Oct 6', utilization: 73 },
  { week: 'Oct 13', utilization: 75 }
]

export function summarizeEngagements(engagements: ConsultantEngagement[]) {
  const activeEngagements = engagements.filter(engagement => engagement.status !== 'Completed')
  const total = (values: number[]) => values.reduce((sum, value) => sum + value, 0)
  const average = (values: number[]) => values.length ? Math.round(total(values) / values.length) : 0

  return {
    activeEngagements: activeEngagements.length,
    billableHoursThisWeek: total(activeEngagements.map(engagement => engagement.billableHoursThisWeek)),
    averageUtilization: average(activeEngagements.map(engagement => engagement.utilization)),
    averageClientSatisfaction: average(activeEngagements.map(engagement => engagement.clientSatisfaction))
  }
}
