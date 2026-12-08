// Converts a value to a Prolog term.
// strings -> quoted atoms ('it\'s'), numbers/booleans/null -> bare, arrays -> lists.
const toTerm = (value, key) => {
  if (typeof value === 'string') {
    return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new Error(`Unsupported number for ${key}: ${value}`);
    }
    return String(value);
  }
  if (typeof value === 'boolean') return String(value);
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    return `[${value.map((item) => toTerm(item, key)).join(',')}]`;
  }
  throw new Error(`Unsupported value for ${key}: ${typeof value}`);
};

const objectToPrologFacts = (object) => {
  // Initialize an empty array to store the Prolog facts
  let prologFacts = [];

  // Iterate through the object properties
  for (const key in object) {
      // Check if the property name follows Prolog naming conventions
      if (!/^[a-z][a-zA-Z0-9_]*$/.test(key)) {
          throw new Error(`Invalid Prolog property name: ${key}`);
      }

      // undefined has no Prolog equivalent: the property is skipped
      if (object[key] === undefined) continue;

      // Convert the key-value pair to a Prolog fact and add it to the array
      prologFacts.push(`${key}(${toTerm(object[key], key)}).`);
  }

  // Return the array of Prolog facts
  return prologFacts;
};

module.exports = objectToPrologFacts;
