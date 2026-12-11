import {analyzeArray} from "./script.js";

describe('analyze array', () => {
    test('return object', () => {
        expect(analyzeArray([1,8,3,4,2,6])).toEqual({average: 4, min: 1, max: 8, length: 6});
    });
    test('return another object', () => {
        expect(analyzeArray([11,8,34,45,28,6,60,10])).toEqual({average: 25.25, min: 6, max: 60, length: 8});
    });
});