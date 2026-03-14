import { render, screen } from '@testing-library/react'
import { notFound } from 'next/navigation'
import BlogPost, { generateMetadata } from '@/app/blog/[slug]/page'

// Mock Next.js components and functions
jest.mock('next/navigation', () => ({
  notFound: jest.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}))

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

const mockNotFound = notFound as jest.MockedFunction<typeof notFound>

describe('BlogPost Page', () => {
  beforeEach(() => {
    mockNotFound.mockClear()
  })

  it('renders blog post with valid slug', async () => {
    const mockParams = Promise.resolve({ slug: 'introduccion-nextjs-15' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Check if post title is rendered as main heading
    expect(screen.getByRole('heading', { level: 1, name: 'Introducción a Next.js 15' })).toBeInTheDocument()
    
    // Check if back link is present
    expect(screen.getByText('← Volver al blog')).toBeInTheDocument()
    
    // Check if back link has correct href
    const backLink = screen.getByText('← Volver al blog').closest('a')
    expect(backLink).toHaveAttribute('href', '/blog')
  })

  it('renders blog post with numeric ID', async () => {
    const mockParams = Promise.resolve({ slug: '2' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Should find post by ID and render its title in h1
    expect(screen.getByRole('heading', { level: 1, name: 'Introducción a Next.js 15' })).toBeInTheDocument()
    
    // Check author and date information
    expect(screen.getByText(/Por Tech Expert/)).toBeInTheDocument()
  })

  it('renders post content with HTML', async () => {
    const mockParams = Promise.resolve({ slug: 'primer-post' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Check if post title is rendered
    expect(screen.getByText('Mi Primer Post del Blog')).toBeInTheDocument()
    
    // Check if HTML content is rendered (dangerouslySetInnerHTML)
    expect(screen.getByText('¿Qué encontrarás aquí?')).toBeInTheDocument()
    expect(screen.getByText('Tutoriales de desarrollo web')).toBeInTheDocument()
  })

  it('renders About Me section', async () => {
    const mockParams = Promise.resolve({ slug: 'introduccion-nextjs-15' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Check About Me section
    expect(screen.getByText('About me')).toBeInTheDocument()
    expect(screen.getByText(/Soy un desarrollador apasionado/)).toBeInTheDocument()
  })

  it('renders Blog section with featured article', async () => {
    const mockParams = Promise.resolve({ slug: 'introduccion-nextjs-15' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Check Blog section
    expect(screen.getByText('Blog')).toBeInTheDocument()
    expect(screen.getByText('Artículo Destacado: El Futuro del Desarrollo Web')).toBeInTheDocument()
  })

  it('renders related posts in sidebar', async () => {
    const mockParams = Promise.resolve({ slug: 'introduccion-nextjs-15' })
    
    render(await BlogPost({ params: mockParams }))
    
    // Check if related posts are shown
    expect(screen.getByText('Tailwind CSS: Guía Completa')).toBeInTheDocument()
    expect(screen.getByText('React Server Components')).toBeInTheDocument()
  })

  it('calls notFound when post does not exist', async () => {
    const mockParams = Promise.resolve({ slug: 'non-existent-post' })
    
    // This should call notFound() and throw error
    await expect(BlogPost({ params: mockParams })).rejects.toThrow('NEXT_NOT_FOUND')
    
    expect(mockNotFound).toHaveBeenCalledTimes(1)
  })

  it('calls notFound when numeric ID does not exist', async () => {
    const mockParams = Promise.resolve({ slug: '999' })
    
    await expect(BlogPost({ params: mockParams })).rejects.toThrow('NEXT_NOT_FOUND')
    
    expect(mockNotFound).toHaveBeenCalledTimes(1)
  })
})

describe('generateMetadata function', () => {
  it('generates correct metadata for existing post', async () => {
    const mockParams = Promise.resolve({ slug: 'introduccion-nextjs-15' })
    
    const metadata = await generateMetadata({ params: mockParams })
    
    expect(metadata).toEqual({
      title: 'Introducción a Next.js 15',
      description: 'Artículo por Tech Expert - Introducción a Next.js 15'
    })
  })

  it('generates fallback metadata for non-existent post', async () => {
    const mockParams = Promise.resolve({ slug: 'non-existent' })
    
    const metadata = await generateMetadata({ params: mockParams })
    
    expect(metadata).toEqual({
      title: 'Post no encontrado'
    })
  })

  it('generates metadata for post found by slug', async () => {
    const mockParams = Promise.resolve({ slug: 'primer-post' })
    
    const metadata = await generateMetadata({ params: mockParams })
    
    expect(metadata).toEqual({
      title: 'Mi Primer Post del Blog',
      description: 'Artículo por Autor Ejemplo - Mi Primer Post del Blog'
    })
  })
})
