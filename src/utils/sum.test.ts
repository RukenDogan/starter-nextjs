import { sum } from './sum';
import { it, expect, describe, vi } from 'vitest';

vi.mock('./getNumber', () => ({  
  getNumber: () => 12
}))

describe('sum utility function', () => {
    it('should correctly log the sum of two numbers' , () => {
        const a = 8 
        
        expect(sum(a)).toBe(20)
  })
})