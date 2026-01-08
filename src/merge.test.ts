import { merge } from "./merge";

describe('Merge Function', () => {
    it('should merge three collections into one sorted array (ascending)', ()=>{
        const c1 = [20,15,10];
        const c2 = [8,13,18];
        const c3 = [12,19,21];

        const result = merge(c1, c2, c3);

        expect(result).toEqual([8,10,12,13,15,18,19,20,21])
    })

    it('should handle empty arrays', ()=>{
        const result = merge([],[],[]);
        
        expect(result).toEqual([])
    })

    it('should handle arrays with different sizes', ()=>{
        const c1 = [3,1];
        const c2 = [2];
        const c3 = [4,5];

        expect(merge(c1,c2,c3)).toEqual([1,2,3,4,5]);
    })

    it('should handle negative numbers and duplicates', ()=>{
        const c1 = [5, 0, -5];
        const c2 = [-10, -5, 0];
        const c3 = [-2, 0, 10];

        const result = merge(c1, c2, c3);
        
        expect(result).toEqual([-10, -5, -5, -2, 0, 0, 0, 5, 10]);
    })

    it('should handle decimal numbers correctly', () => {
        const c1 = [2.7, 1.5, 0.5];
        const c2 = [0.1, 1.2, 2.2];
        const c3 = [1.1, 3.3, 4.4];

        const result = merge(c1, c2, c3);
        
        expect(result).toEqual([0.1, 0.5, 1.1, 1.2, 1.5, 2.2, 2.7, 3.3, 4.4]);
    });
})