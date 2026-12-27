/* global describe it expect afterEach */
import { JSONEditor } from '../../src/core'

describe('Object infoText (issue 1011)', () => {
  let editor
  let element

  const render = (options, ready) => {
    element = document.createElement('div')
    document.body.appendChild(element)
    editor = new JSONEditor(element, {
      theme: 'html',
      schema: {
        properties: {
          test: { type: 'object', options, properties: { subProperty: { type: 'string' } } }
        }
      }
    })
    editor.on('ready', () => ready(editor.getEditor('root.test').title))
  }

  afterEach(() => {
    editor.destroy()
    element.remove()
  })

  it('shows the tooltip once next to the object title after updating the value', (done) => {
    render({ infoText: 'InfoText here' }, (title) => {
      editor.setValue({ test: { subProperty: 'updated' } })
      const tips = title.querySelectorAll('.je-infobutton-tooltip')
      expect(Array.from(tips, tip => tip.textContent)).toEqual(['InfoText here'])
      done()
    })
  })

  it('omits the info button on compact objects', (done) => {
    render({ compact: true, infoText: 'InfoText here' }, (title) => {
      expect(title.querySelector('.je-infobutton-icon')).toBeNull()
      done()
    })
  })
})
