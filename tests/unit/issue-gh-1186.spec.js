/* global describe it expect afterEach */
import { JSONEditor } from '../../src/core'

describe('Category selection (issue 1186)', () => {
  let editor
  let element

  afterEach(() => {
    editor.destroy()
    element.remove()
  })

  it('keeps the selected panel across updates and falls back when it is removed', (done) => {
    element = document.createElement('div')
    document.body.appendChild(element)
    const category = () => ({ type: 'object', properties: { value: { type: 'string' } } })
    editor = new JSONEditor(element, {
      theme: 'html',
      schema: {
        type: 'object',
        format: 'categories',
        properties: { tab_a: category(), tab_b: category(), tab_c: category() }
      }
    })

    editor.on('ready', () => {
      const visible = () => Array.from(element.querySelectorAll('input[name]'))
        .filter(input => input.getClientRects().length)
        .map(input => input.name)

      expect(visible()).toEqual(['root[tab_a][value]'])
      element.querySelectorAll('.je-tab--top')[1].click()
      expect(visible()).toEqual(['root[tab_b][value]'])

      for (const value of ['first', 'second']) {
        editor.setValue({ tab_a: { value: 'a' }, tab_b: { value }, tab_c: { value: 'c' } })
        expect(visible()).toEqual(['root[tab_b][value]'])
        expect(editor.getValue().tab_b.value).toBe(value)
      }

      editor.setValue({ tab_a: { value: 'a' }, tab_c: { value: 'c' } })
      expect(visible()).toEqual(['root[tab_a][value]'])
      done()
    })
  })
})
