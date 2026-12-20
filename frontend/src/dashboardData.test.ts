import { describe, expect, it } from 'vitest'
import { summarizeEngagements, type ConsultantEngagement } from './dashboardData'

describe('summarizeEngagements', () => {
  it('summarizes active consultant work without counting completed engagements', () => {
    const engagements: ConsultantEngagement[] = [
      {
        client: 'Client A',
        project: 'Discovery',
        status: 'In progress',
        utilization: 70,
        billableHoursThisWeek: 30,
        clientSatisfaction: 90
      },
      {
        client: 'Client B',
        project: 'Planning',
        status: 'At risk',
        utilization: 80,
        billableHoursThisWeek: 35,
        clientSatisfaction: 80
      },
      {
        client: 'Client C',
        project: 'Delivery',
        status: 'Completed',
        utilization: 100,
        billableHoursThisWeek: 0,
        clientSatisfaction: 100
      }
    ]

    expect(summarizeEngagements(engagements)).toEqual({
      activeEngagements: 2,
      billableHoursThisWeek: 65,
      averageUtilization: 75,
      averageClientSatisfaction: 85
    })
  })

  it('returns zeroed metrics when there are no active engagements', () => {
    expect(summarizeEngagements([])).toEqual({
      activeEngagements: 0,
      billableHoursThisWeek: 0,
      averageUtilization: 0,
      averageClientSatisfaction: 0
    })
  })
})
