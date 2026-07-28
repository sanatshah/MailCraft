import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TemplateEditor } from './TemplateEditor'

const templatePayload = {
  id: 'tpl-new',
  name: 'Untitled Template',
  subject: '',
  preview_text: '',
  content: [],
  created_at: '2026-01-01T00:00:00+00:00',
  updated_at: '2026-01-01T00:00:00+00:00',
}

describe('TemplateEditor create flow', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(JSON.stringify(templatePayload)))),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders editor after create navigation without infinite re-renders', async () => {
    render(
      <MemoryRouter initialEntries={['/templates/tpl-new']}>
        <Routes>
          <Route path="/templates/:id" element={<TemplateEditor />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByTestId('template-editor')).toBeInTheDocument()
    })
  })
})
