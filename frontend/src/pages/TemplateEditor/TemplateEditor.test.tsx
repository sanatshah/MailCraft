import { render, screen, waitFor, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TemplateEditor } from './TemplateEditor'

const templatePayload = {
  id: 'tpl-1',
  name: 'Welcome',
  subject: 'Hello',
  preview_text: '',
  content: [
    {
      id: 'b1',
      type: 'text' as const,
      properties: { content: 'Hi', fontSize: 16, color: '#000', alignment: 'left' as const, padding: 12 },
    },
  ],
  created_at: '2026-01-01T00:00:00+00:00',
  updated_at: '2026-01-01T00:00:00+00:00',
}

function pathnameFrom(input: RequestInfo | URL): string {
  const href =
    typeof input === 'string'
      ? input
      : input instanceof Request
        ? input.url
        : input instanceof URL
          ? input.href
          : String(input)
  return new URL(href, 'http://localhost').pathname
}

const htmlPreview = '<!DOCTYPE html><html><body><p>Preview body</p></body></html>'

function setupFetch({
  failHtmlPreview = false,
  failSave = false,
}: { failHtmlPreview?: boolean; failSave?: boolean } = {}) {
  vi.stubGlobal(
    'fetch',
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const path = pathnameFrom(input)
      if (path === '/api/templates/tpl-1' && (!init || init.method === undefined || init.method === 'GET')) {
        return Promise.resolve(new Response(JSON.stringify(templatePayload)))
      }
      if (path === '/api/templates/tpl-1' && init?.method === 'PUT') {
        if (failSave) {
          return Promise.resolve(new Response('server error', { status: 500 }))
        }
        return Promise.resolve(new Response(JSON.stringify({ ...templatePayload, ...JSON.parse(String(init.body)) })))
      }
      if (path === '/api/templates/tpl-1/html') {
        if (failHtmlPreview) {
          return Promise.resolve(new Response('server error', { status: 500 }))
        }
        return Promise.resolve(
          new Response(htmlPreview, {
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }),
        )
      }
      return Promise.resolve(new Response('not found', { status: 404 }))
    }),
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
  cleanup()
})

describe('TemplateEditor', () => {
  beforeEach(() => {
    setupFetch()
  })

  it('opens rendered email preview when Preview Email is clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/templates/tpl-1']}>
        <Routes>
          <Route path="/templates/:id" element={<TemplateEditor />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('template-editor')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Preview Email' }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Email Preview' })).toBeInTheDocument()
    })
    expect(screen.getByTitle('Rendered email preview')).toHaveAttribute('srcdoc', htmlPreview)
  })

  it('keeps HTML source available from the preview modal', async () => {
    render(
      <MemoryRouter initialEntries={['/templates/tpl-1']}>
        <Routes>
          <Route path="/templates/:id" element={<TemplateEditor />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('template-editor')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Preview Email' }))
    await waitFor(() => {
      expect(screen.getByRole('dialog', { name: 'Email Preview' })).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'HTML' }))

    expect(screen.getByRole('tabpanel', { name: 'HTML source' })).toHaveTextContent('Preview body')
    expect(screen.getByRole('button', { name: 'Copy HTML' })).toBeInTheDocument()
  })

  it('shows a visible error when email preview generation fails', async () => {
    vi.unstubAllGlobals()
    setupFetch({ failHtmlPreview: true })

    render(
      <MemoryRouter initialEntries={['/templates/tpl-1']}>
        <Routes>
          <Route path="/templates/:id" element={<TemplateEditor />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('template-editor')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Preview Email' }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Unable to generate the email preview. Please try again.',
      )
    })
  })

  it('shows a visible error when save fails before preview', async () => {
    vi.unstubAllGlobals()
    setupFetch({ failSave: true })

    render(
      <MemoryRouter initialEntries={['/templates/tpl-1']}>
        <Routes>
          <Route path="/templates/:id" element={<TemplateEditor />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('template-editor')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: 'Preview Email' }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Unable to generate the email preview. Please try again.',
      )
    })
    expect(screen.queryByRole('heading', { name: 'Email Preview' })).not.toBeInTheDocument()
  })
})
