//function that takes a string and returns it with the first character capitalized
export function capitalizeString(string) {
    const firstChar = string[0].toUpperCase();
    let remainingChars = "";
    for (let i = 1; i < string.length; i++) {
        remainingChars += string[i];
    }
    return `${firstChar}${remainingChars}`;
}

//function that takes a string and returns it reversed
export function reverseString(string) {
    let reversedString = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reversedString += string[i];
    }
    return reversedString;
}

//calculator object with functions for add, subtract, multiply, divide
export const calculator = {
    add: (num1, num2) => num1 + num2,
    multiply: (num1, num2) => num1 * num2,
    subtract: (num1, num2) => num1 - num2,
    divide: (num1, num2) => num1 / num2
}

//caesarCipher function
export function caesarCipher(string, key) {
    const plainAlphabet = "abcdefghijklmnopqrstuvwxyz";
    const startLetterShift = (key < 0) ? 26 + (key % 26) : key % 26; /*takes care of negative keys too*/
    
    let firstCipherAlphabet = plainAlphabet.slice(startLetterShift); /*cuts from key index up to the end*/
    let secondCipherAlphabet = plainAlphabet.slice(0, startLetterShift); /*cuts from 0 index up to but NOT including key*/ 
    let fullCipherAlphabet = `${firstCipherAlphabet}${secondCipherAlphabet}`;

    let fullCipherText = "";

    for (let i = 0; i < string.length; i++) {
        const currentChar = string[i];
        const lowerChar = currentChar.toLowerCase();
        const index = plainAlphabet.indexOf(lowerChar);

        if (index === -1) {
            fullCipherText += currentChar;
        } else if (currentChar === currentChar.toUpperCase()) {
            fullCipherText += fullCipherAlphabet[index].toUpperCase();
        } else {
            fullCipherText += fullCipherAlphabet[index];
        }
    }

    return fullCipherText;
}

export function analyzeArray(array) {
    let sum = 0;
    const length = array.length;
    
    array.forEach((item) => {
        return sum += item;
    });
    
    const average = sum / length;
    
    let min = array[0];
    let max = array[0];

    array.forEach((item) => {
        min = (min < item) ? min : item;
        max = (max > item) ? max : item;
    });

    return {
        average: average,
        min: min,
        max: max,
        length: length
    }
}