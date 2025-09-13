const fuelEmissions = {
    benzyna: 2.32, // kg CO2 per liter
    diesel: 2.68,
    lpg: 1.51
};

const fuelTypeSelect = document.getElementById('fuelType');
const methodRadios = document.getElementsByName('calcMethod');
const method1inputs = document.getElementById('method1inputs');
const method2inputs = document.getElementById('method2inputs');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');

function updateInputs() {
    const selectedMethod = Array.from(methodRadios).find(r => r.checked).value;
    if (selectedMethod === 'spalanie') {
        method1inputs.classList.remove('hidden');
        method2inputs.classList.add('hidden');
    } else {
        method1inputs.classList.add('hidden');
        method2inputs.classList.remove('hidden');
    }
}

methodRadios.forEach(radio => {
    radio.addEventListener('change', updateInputs);
});

calculateBtn.addEventListener('click', () => {
    const fuelType = fuelTypeSelect.value;
    const emissionFactor = fuelEmissions[fuelType];

    const selectedMethod = Array.from(methodRadios).find(r => r.checked).value;
    let co2Emission = 0;

    resultDiv.textContent = '';

    if (selectedMethod === 'spalanie') {
        const consumption = parseFloat(document.getElementById('consumption').value);
        const distance = parseFloat(document.getElementById('distance').value);

        if (isNaN(consumption) || consumption <= 0) {
            alert('Proszę podać poprawne spalanie auta (l/100 km).');
            return;
        }
        if (isNaN(distance) || distance <= 0) {
            alert('Proszę podać poprawną ilość przejechanych kilometrów.');
            return;
        }

        const fuelUsed = (consumption / 100) * distance;
        co2Emission = fuelUsed * emissionFactor;

        const titleDiv = document.createElement('div');
        titleDiv.classList.add('result-title');
        titleDiv.textContent = `Emisja CO₂ dla przejazdu ${distance} km:`;

        const emissionDiv = document.createElement('div');
        emissionDiv.classList.add('result-emission');
        emissionDiv.textContent = `${co2Emission.toFixed(2)} kg`;

        const detailsDiv = document.createElement('div');
        detailsDiv.classList.add('result-details');
        detailsDiv.textContent = `Zużyte paliwo: ${fuelUsed.toFixed(2)} litrów`;

        resultDiv.appendChild(titleDiv);
        resultDiv.appendChild(emissionDiv);
        resultDiv.appendChild(detailsDiv);

    } else if (selectedMethod === 'zuzycie') {
        const fuelAmount = parseFloat(document.getElementById('fuelAmount').value);
        if (isNaN(fuelAmount) || fuelAmount <= 0) {
            alert('Proszę podać poprawną ilość zużytego paliwa.');
            return;
        }
        co2Emission = fuelAmount * emissionFactor;

        const titleDiv = document.createElement('div');
        titleDiv.classList.add('result-title');
        titleDiv.textContent = `Emisja CO₂ dla zużycia ${fuelAmount.toFixed(2)} litrów paliwa:`;

        const emissionDiv = document.createElement('div');
        emissionDiv.classList.add('result-emission');
        emissionDiv.textContent = `${co2Emission.toFixed(2)} kg`;

        resultDiv.appendChild(titleDiv);
        resultDiv.appendChild(emissionDiv);
    }
});

updateInputs();

