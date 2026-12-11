import {calculator} from "./script.js";

describe('add numbers', () => {
    test('add 2 positive numbers', () => {
        expect(calculator.add(10,12)).toEqual(22);
    });
    test('add 2 negative numbers', () => {
        expect(calculator.add(-3,-5)).toEqual(-8);
    })
    test('add 1 positive greater number, 1 negative number', () => {
        expect(calculator.add(6,-2)).toEqual(4);
    });
    test('add 1 positive number, 1 negative greater number', () => {
        expect(calculator.add(5,-8)).toEqual(-3);
    });
    test('add 1 decimal number, 1 whole number', () => {
        expect(calculator.add(12.34,16)).toEqual(28.34);
    });
    test('add 2 positive decimal numbers', () => {
        expect(calculator.add(0.856,13.199)).toEqual(14.055);
    });
    test('add 2 negative decimal numbers', () => {
        expect(calculator.add(-85.54,-0.998)).toBeCloseTo(-86.538);
    });
    test('add 1 positive decimal number, 1 negative greater decimal number', () => {
        expect(calculator.add(13.283,-28.480)).toBeCloseTo(-15.197);
    });
});

describe('multiply numbers', () => {
    test('multiply 2 positive numbers', () => {
        expect(calculator.multiply(10,12)).toEqual(120);
    });
    test('multiply 2 negative numbers', () => {
        expect(calculator.multiply(-3,-5)).toEqual(15);
    })
    test('multiply 1 positive number, 1 negative number', () => {
        expect(calculator.multiply(6,-2)).toEqual(-12);
    });
    test('multiply 1 decimal number, 1 whole number', () => {
        expect(calculator.multiply(12.34,16)).toBeCloseTo(197.44);
    });
    test('multiply 2 positive decimal numbers', () => {
        expect(calculator.multiply(0.856,13.199)).toBeCloseTo(11.298344);
    });
    test('multiply 2 negative decimal numbers', () => {
        expect(calculator.multiply(-85.54,-0.998)).toBeCloseTo(85.36892);
    });
    test('multiply 1 positive decimal number, 1 negative decimal number', () => {
        expect(calculator.multiply(13.283,-28.480)).toBeCloseTo(-378.29984);
    });
});

describe('divide numbers', () => {
    test('divide 2 positive numbers, greater dividend', () => {
        expect(calculator.divide(12,10)).toBeCloseTo(1.2);
    });
    test('divide 2 positive numbers, greater divisor', () => {
        expect(calculator.divide(10,12)).toBeCloseTo(0.83333,5); /*2nd argument is to expect how many decimal digits; without 2nd argument, jest calculates 2 decimal digits by default*/
    });
    test('divide 2 negative numbers, greater divisor', () => {
        expect(calculator.divide(-3,-5)).toBeCloseTo(0.6);
    })
    test('divide 1 positive number, 1 negative number, greater dividend', () => {
        expect(calculator.divide(6,-2)).toEqual(-3);
    });
    test('divide 1 decimal number, 1 whole number, greater divisor', () => {
        expect(calculator.divide(12.34,16)).toBeCloseTo(0.77125,5);
    });
    test('divide 2 positive decimal numbers, greater divisor', () => {
        expect(calculator.divide(0.856,13.199)).toBeCloseTo(0.06485,5);
    });
    test('divide 2 negative decimal numbers, greater dividend', () => {
        expect(calculator.divide(-85.54,-0.998)).toBeCloseTo(85.71142,5);
    });
    test('divide 1 positive decimal number, 1 negative decimal number, greater divisor', () => {
        expect(calculator.divide(13.283,-28.480)).toBeCloseTo(-0.46640,5);
    });
});

describe('subtract numbers', () => {
    test('subtract 2 positive numbers, greater minuend', () => {
        expect(calculator.subtract(12,10)).toEqual(2);
    });
    test('subtract 2 positive numbers, greater subtrahend', () => {
        expect(calculator.subtract(10,12)).toEqual(-2); 
    });
    test('subtract 2 negative numbers, greater subtrahend', () => {
        expect(calculator.subtract(-3,-5)).toEqual(2);
    })
    test('subtract 1 positive number, 1 negative number, greater minuend', () => {
        expect(calculator.subtract(6,-2)).toEqual(8);
    });
    test('subtract 1 positive number, 1 negative number, greater subtrahend', () => {
        expect(calculator.subtract(6,-10)).toEqual(16);
    });
    test('subtract 1 negative number, 1 positive number, greater minuend', () => {
        expect(calculator.subtract(-15,10)).toEqual(-25);
    });
    test('subtract 1 negative number, 1 positive number, greater subtrahend', () => {
        expect(calculator.subtract(-15,8)).toEqual(-23);
    });
    test('subtract 1 decimal number, 1 whole number, greater subtrahend', () => {
        expect(calculator.subtract(12.34,16)).toBeCloseTo(-3.66);
    });
    test('subtract 2 positive decimal numbers, greater subtrahend', () => {
        expect(calculator.subtract(0.856,13.199)).toBeCloseTo(-12.343,5);
    });
    test('subtract 2 negative decimal numbers, greater minuend', () => {
        expect(calculator.subtract(-85.54,-0.998)).toBeCloseTo(-84.542,5);
    });
    test('subtract 1 positive decimal number, 1 negative decimal number, greater subtrahend', () => {
        expect(calculator.subtract(13.283,-28.480)).toBeCloseTo(41.763,5);
    });
});

