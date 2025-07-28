import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Hero from './index'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <div {...props}>{children}</div>,
    h1: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <p {...props}>{children}</p>,
    button: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <button {...props}>{children}</button>,
    span: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <span {...props}>{children}</span>,
  },
}))

describe('Hero Component', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('renders hero section with main heading', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Hi, I'm/)).toBeInTheDocument()
    expect(screen.getByText('View My Work')).toBeInTheDocument()
    expect(screen.getByText('Get In Touch')).toBeInTheDocument()
  })

  it('displays the Firebase gradient styling classes', () => {
    render(<Hero />)
    
    const gradientElements = document.querySelectorAll('.firebase-gradient')
    expect(gradientElements.length).toBeGreaterThan(0)
  })

  it('has proper semantic structure', () => {
    render(<Hero />)
    
    const section = document.querySelector('section')
    expect(section).toHaveClass('min-h-screen')
    
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
  })

  it('includes scroll indicator', () => {
    render(<Hero />)
    
    const scrollIndicator = document.querySelector('.absolute.bottom-8')
    expect(scrollIndicator).toBeInTheDocument()
  })
})
