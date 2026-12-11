import {caesarCipher} from "./script.js";

describe('caesar cipher tests', () => {
    test('lower case string without spaces or special chars', () => {
        expect(caesarCipher('julius', 3)).toEqual('mxolxv')
    });
    test('case preservation', () => {
        expect(caesarCipher('HeLLo', 3)).toEqual('KhOOr');
    });
    test('test wrapping from z to a', () => {
        expect(caesarCipher('xyz', 3)).toEqual('abc');
    });
    test('test punctuations and spaces', () => {
        expect(caesarCipher('Hello, World!', 3)).toEqual('Khoor, Zruog!');
    });
    test('test keys that are greater than 26', () => {
        expect(caesarCipher('Hello, World!', 33)).toEqual('Olssv, Dvysk!');
    });
    test('test keys that are negative', () => {
        expect(caesarCipher('Julius Caesar', -15)).toEqual('Ufwtfd Nlpdlc');
    });
    test('test Julius Caesar in shift 15', () => {
        expect(caesarCipher('Julius Caesar', 15)).toEqual('Yjaxjh Rpthpg');
    });
    test('test decrypt of RFWHZX HWFXXZX encoded with a shift 5', () => {
        //since it's decrypt, use the equivalent negative number according to https://crypto.interactive-maths.com/caesar-shift-cipher.html
        expect(caesarCipher('RFWHZX HWFXXZX', -5)).toEqual('MARCUS CRASSUS');
    });
});