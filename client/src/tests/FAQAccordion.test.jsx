import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import FAQAccordion from '../components/FAQAccordion'

describe('FAQAccordion', () => {
  it('opens and closes an answer when its question is toggled', () => {
    render(<FAQAccordion />)
    const question = screen.getByRole('button', { name: /how do i register as a patient/i })

    expect(question).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/choose signup, enter your name/i)).toBeInTheDocument()

    fireEvent.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/choose signup, enter your name/i)).not.toBeInTheDocument()
  })
})
