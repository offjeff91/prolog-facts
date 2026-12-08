# prolog-facts
An npm package that take any simple Javascript object and represent it as a Prolog fact

## npm

https://www.npmjs.com/package/prolog-facts

## Installation
```
npm install prolog-facts
```

## Breaking change in 2.0.0

Strings are now written as single-quoted Prolog atoms (`name('Jairzinho').`).
Version 1.x printed them unquoted (`name(Jairzinho).`), which is not valid Prolog
for text with spaces or capital letters (an unquoted capitalised token is a variable).
Code that parsed the old output must be updated.

## Usage

```javascript
const prologFacts = require('prolog-facts');

const object = {
  name: 'Jairzinho',
  age: 30,
  club: 'Botafogo'
};

console.log(prologFacts(object).join('\n'));
```

`prologFacts(object)` returns an array with one fact (string) per property.

## Output

```
name('Jairzinho').
age(30).
club('Botafogo').
```

## Value mapping

| JavaScript | Prolog |
|---|---|
| string | single-quoted atom; `'` and `\` are escaped with `\` (`'it\'s'`) |
| number, boolean | bare (`30`, `1.5`, `true`) |
| `null` | the atom `null` |
| `undefined` | property skipped (no fact) |
| array | list (`[1,'a b',[true]]`), items converted by the same rules |
| object, function, `NaN`, `Infinity` | throws an `Error` |

Property names must match `^[a-z][a-zA-Z0-9_]*$`, otherwise an `Error` is thrown.
