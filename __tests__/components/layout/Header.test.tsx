import { render, screen } from '@testing-library/react'
import { usePathname } from 'next/navigation'
import Header from '@/app/components/layout/Header'

// Mock Next.js navigation hook
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}))

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>

describe('Header Component', () => {
  beforeEach(() => {
    // Reset mock before each test
    mockUsePathname.mockClear()
  })

  it('renders the app title and navigation links', () => {
    mockUsePathname.mockReturnValue('/')
    
    render(<Header />)
    
    // Check if app title is rendered
    expect(screen.getByText('Mi App')).toBeInTheDocument()
    
    // Check if all navigation links are rendered
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
  })

  it('highlights the active navigation item for home page', () => {
    mockUsePathname.mockReturnValue('/')
    
    render(<Header />)
    
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    // Home should be active (darker text)
    expect(homeLink).toHaveClass('text-zinc-900')
    
    // Other links should not be active (lighter text)
    expect(aboutLink).toHaveClass('text-zinc-600')
    expect(blogLink).toHaveClass('text-zinc-600')
  })

  it('highlights the active navigation item for about page', () => {
    mockUsePathname.mockReturnValue('/about')
    
    render(<Header />)
    
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    // About should be active
    expect(aboutLink).toHaveClass('text-zinc-900')
    
    // Other links should not be active
    expect(homeLink).toHaveClass('text-zinc-600')
    expect(blogLink).toHaveClass('text-zinc-600')
  })

  it('highlights the active navigation item for blog pages', () => {
    mockUsePathname.mockReturnValue('/blog/some-post')
    
    render(<Header />)
    
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    // Blog should be active (works with startsWith)
    expect(blogLink).toHaveClass('text-zinc-900')
    
    // Other links should not be active
    expect(homeLink).toHaveClass('text-zinc-600')
    expect(aboutLink).toHaveClass('text-zinc-600')
  })

  it('renders navigation links with correct href attributes', () => {
    mockUsePathname.mockReturnValue('/')
    
    render(<Header />)
    
    const homeLink = screen.getByText('Home').closest('a')
    const aboutLink = screen.getByText('About').closest('a')
    const blogLink = screen.getByText('Blog').closest('a')
    
    expect(homeLink).toHaveAttribute('href', '/')
    expect(aboutLink).toHaveAttribute('href', '/about')
    expect(blogLink).toHaveAttribute('href', '/blog')
  })
})
