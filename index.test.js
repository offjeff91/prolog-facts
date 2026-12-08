const objectToPrologFacts = require('./index');

describe('objectToPrologFacts', () => {
    it('should convert object properties to Prolog facts', () => {
        const object = {
            name: 'John Doe',
            age: 30,
            job: 'Developer',
        };

        expect(objectToPrologFacts(object)).toEqual([
            "name('John Doe').",
            'age(30).',
            "job('Developer').",
        ]);
    });

    it('should throw an error for invalid Prolog property names', () => {
        const object = {
            'first name': 'John',
            'age': 30,
        };

        expect(() => {
            objectToPrologFacts(object);
        }).toThrowError('Invalid Prolog property name: first name');
    });

    it('should escape single quotes and backslashes in strings', () => {
        expect(objectToPrologFacts({ a: "it's", b: 'C:\\dir' })).toEqual([
            "a('it\\'s').",
            "b('C:\\\\dir').",
        ]);
    });

    it('should quote strings with spaces, capitals and empty strings', () => {
        expect(objectToPrologFacts({ a: 'Jair zinho', b: '' })).toEqual([
            "a('Jair zinho').",
            "b('').",
        ]);
    });

    it('should keep numbers and booleans bare', () => {
        expect(objectToPrologFacts({ a: 1.5, b: -2, c: true, d: false })).toEqual([
            'a(1.5).',
            'b(-2).',
            'c(true).',
            'd(false).',
        ]);
    });

    it('should reject NaN and Infinity', () => {
        expect(() => objectToPrologFacts({ a: NaN })).toThrowError('Unsupported number for a');
        expect(() => objectToPrologFacts({ a: Infinity })).toThrowError('Unsupported number for a');
    });

    it('should write null as the atom null and skip undefined', () => {
        expect(objectToPrologFacts({ a: null, b: undefined, c: 1 })).toEqual([
            'a(null).',
            'c(1).',
        ]);
    });

    it('should convert arrays to Prolog lists', () => {
        expect(objectToPrologFacts({ a: [1, 'x y', [true]], b: [] })).toEqual([
            "a([1,'x y',[true]]).",
            'b([]).',
        ]);
    });

    it('should throw for nested objects', () => {
        expect(() => objectToPrologFacts({ a: { b: 1 } })).toThrowError('Unsupported value for a: object');
    });
});
