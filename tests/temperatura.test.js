const {
    fahrenheitParaCelsius,
    celsiusParaFahrenheit
} = require('../dist/temperatura');

test('Converter Fahrenheit para Celsius', () => {
    expect(fahrenheitParaCelsius(32)).toBe(0);
});

test('Converter Celsius para Fahrenheit', () => {
    expect(celsiusParaFahrenheit(100)).toBe(212);
});