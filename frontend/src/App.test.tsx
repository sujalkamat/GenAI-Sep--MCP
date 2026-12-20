import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { fetchStoryById, generateTests } from './api'

vi.mock('./api', () => ({
  fetchStoryById: vi.fn(),
  generateTests: vi.fn()
}))

describe('App', () => {
  beforeEach(() => {
    vi.mocked(fetchStoryById).mockReset()
    vi.mocked(generateTests).mockReset()
  })

  it('keeps the existing test generation workflow available', async () => {
    vi.mocked(generateTests).mockResolvedValue({
      cases: [{
        id: 'TC-001',
        title: 'Accept valid story details',
        steps: ['Submit the completed form'],
        expectedResult: 'Test cases are displayed',
        category: 'Positive'
      }],
      promptTokens: 10,
      completionTokens: 20
    })
    render(<App />)

    fireEvent.change(screen.getByLabelText(/Story Title/), { target: { value: 'New consultant view' } })
    fireEvent.change(screen.getByLabelText(/Acceptance Criteria/), { target: { value: 'A dashboard is available' } })
    fireEvent.click(screen.getByRole('button', { name: /Generate Test Cases/ }))

    await waitFor(() => expect(generateTests).toHaveBeenCalledWith({
      storyTitle: 'New consultant view',
      acceptanceCriteria: 'A dashboard is available',
      description: '',
      additionalInfo: ''
    }))
    expect(await screen.findByText('Accept valid story details')).toBeInTheDocument()
  })

  it('keeps Jira story fetching available from the test generator view', async () => {
    vi.mocked(fetchStoryById).mockResolvedValue({
      storyId: 'SCRUM-14',
      storyTitle: 'Consultant Dashboard View Request',
      description: 'Dashboard details',
      acceptanceCriteria: 'Show relevant data',
      additionalInfo: 'Type: Story'
    })
    render(<App />)

    fireEvent.change(screen.getByLabelText('Story ID'), { target: { value: 'SCRUM-14' } })
    fireEvent.click(screen.getByRole('button', { name: 'Fetch' }))

    expect(await screen.findByDisplayValue('Consultant Dashboard View Request')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Show relevant data')).toBeInTheDocument()
  })

  it('opens the consultant dashboard without removing the existing generator view', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Consultant Dashboard' }))
    expect(screen.getByRole('heading', { name: 'Consultant Dashboard' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Test Generator' }))
    expect(screen.getByLabelText(/Story Title/)).toBeInTheDocument()
  })
})
