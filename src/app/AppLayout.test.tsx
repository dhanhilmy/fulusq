import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from './routes'

// A memory router keeps the URL in memory instead of the browser address bar.
function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('AppLayout', () => {
  it('shows every sidebar link', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const label of ['Dashboard', 'Transactions', 'Debts', 'Import', 'Settings']) {
      expect(nav).toContainElement(screen.getByRole('link', { name: label }))
    }
  })

  it('navigates to a page when its link is clicked', async () => {
    const router = renderAt('/')
    await userEvent.click(screen.getByRole('link', { name: 'Debts' }))

    expect(router.state.location.pathname).toBe('/debts')
    expect(screen.getByRole('heading', { name: 'Debts' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Debts' })).toHaveAttribute('aria-current', 'page')
  })

  it('shows a not-found page for unknown URLs', () => {
    renderAt('/nope')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
