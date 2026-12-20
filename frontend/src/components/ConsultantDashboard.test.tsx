import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ConsultantDashboard from './ConsultantDashboard'

describe('ConsultantDashboard', () => {
  it('shows sample summary metrics and visualizations', () => {
    render(<ConsultantDashboard />)

    expect(screen.getByRole('heading', { name: 'Consultant Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Illustrative sample data')).toBeInTheDocument()
    expect(screen.getAllByText('Active engagements', { exact: true }).length).toBeGreaterThan(0)
    expect(screen.getAllByText('75%').length).toBeGreaterThan(0)
    expect(screen.getByRole('img', { name: /weekly utilization/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Engagement status' })).toBeInTheDocument()

    const table = screen.getByRole('table', { name: 'Client engagements' })
    expect(within(table).getByText('Meridian Health')).toBeInTheDocument()
    expect(within(table).getByText('Northstar Financial')).toBeInTheDocument()
  })
})
