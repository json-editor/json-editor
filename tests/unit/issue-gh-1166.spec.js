/* global describe beforeEach afterEach it expect */
import { JSONEditor } from '../../src/core'
import { spectreTheme as SpectreTheme } from '../../src/themes/spectre'

describe('GitHub issue 1166', () => {
  let element
  let editor

  beforeEach(() => {
    document.body.insertAdjacentHTML('afterbegin', '<div id="fixture"></div>')
    element = document.getElementById('fixture')
  })

  afterEach(() => {
    if (editor) {
      editor.destroy()
      editor = null
    }
    element.remove()
  })

  it('should toggle boolean checkbox in second anyOf branch under Spectre theme @issue-1166', () => {
    editor = new JSONEditor(element, {
      theme: 'spectre',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            bool: {
              type: 'boolean',
              format: 'checkbox'
            }
          },
          anyOf: [
            { title: 'a' },
            { title: 'b' }
          ]
        }
      },
      startval: [{ bool: false }]
    })

    return editor.promise.then(() => {
      const switcher = element.querySelector('select.je-switcher')
      expect(switcher).toBeTruthy()
      switcher.value = 'b'
      switcher.dispatchEvent(new Event('change'))

      const labels = Array.from(element.querySelectorAll('label.form-checkbox'))
      const visibleLabels = labels.filter(l => !l.closest('[style*="display: none"]'))
      expect(visibleLabels.length).toBe(1)
      const visibleLabel = visibleLabels[0]
      const visibleInput = visibleLabel.querySelector('input[type="checkbox"]')
      expect(visibleLabel.getAttribute('for')).toBeNull()

      visibleLabel.click()
      expect(visibleInput.checked).toBe(true)
      expect(editor.getValue()[0].bool).toBe(true)

      visibleLabel.click()
      expect(visibleInput.checked).toBe(false)
      expect(editor.getValue()[0].bool).toBe(false)
    })
  })

  it('should remove for attribute when Spectre wraps a checkbox input inside its label @issue-1166', () => {
    const theme = new SpectreTheme({ options: {} })

    const checkboxLabel = theme.getCheckboxLabel('Option', false)
    checkboxLabel.htmlFor = 'dup-id'
    const checkboxInput = theme.getCheckbox()
    checkboxInput.id = 'dup-id'
    theme.getFormCheckboxControl(checkboxLabel, checkboxInput, false)
    expect(checkboxLabel.contains(checkboxInput)).toBe(true)
    expect(checkboxLabel.getAttribute('for')).toBeNull()

    const controlLabel = theme.getCheckboxLabel('Control', false)
    controlLabel.htmlFor = 'dup-id-2'
    const controlInput = theme.getCheckbox()
    controlInput.id = 'dup-id-2'
    theme.getFormControl(controlLabel, controlInput, null, null, 'dup-id-2')
    expect(controlLabel.contains(controlInput)).toBe(true)
    expect(controlLabel.getAttribute('for')).toBeNull()
    expect(controlInput.getAttribute('id')).toBe('dup-id-2')
  })
})
