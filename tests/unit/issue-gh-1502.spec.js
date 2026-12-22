/* global describe it expect */
import { spectreIconlib as SpectreIconLib } from '../../src/iconlibs/spectre'

describe('Spectre Flatpickr icons (issue 1502)', () => {
  it('uses edit for the date picker and cross to clear the value', () => {
    const icons = new SpectreIconLib()
    expect(icons.getIcon('calendar').className).toBe('icon icon-edit')
    expect(icons.getIcon('clear').className).toBe('icon icon-cross')
  })
})
