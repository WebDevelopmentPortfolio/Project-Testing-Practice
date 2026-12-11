import {capitalizeString} from "./script.js";

describe('capitalizeString', () => {
    test('one string', () => {
        expect(capitalizeString('perpendicular')).toEqual('Perpendicular');
    });
    test('string with space', () => {
        expect(capitalizeString('jane doe')).toEqual('Jane doe');
    });
});