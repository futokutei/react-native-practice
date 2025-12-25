const {default :TestRunner} = require("jest-runner");
const multiplier = require("./timesTwo");

test('Повертає число, помножене на 2', () => {expect(multiplier(10)).toBe(20);

});
