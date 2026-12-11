import {reverseString} from "./script.js";

describe('reverse string', () => {
    test('string without space', () => {
        expect(reverseString('house')).toEqual('esuoh');
    });
    test('string with space', () => {
        expect(reverseString('i love javascript')).toEqual('tpircsavaj evol i');
    });
});