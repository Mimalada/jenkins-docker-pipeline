function fahrenheitParaCelsius(f) {
    return (f - 32) * 5 / 9;
}

function celsiusParaFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

module.exports = {
    fahrenheitParaCelsius,
    celsiusParaFahrenheit
};