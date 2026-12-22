// this is Google's suggestion for improvement, original code in C2a file
const form4 = document.getElementById('form4');
const resultDisplay4 = document.getElementById('result4');

form4.addEventListener('submit', function(event) {
    event.preventDefault(); // 1. Stop the browser from reloading the page

    // 2. Run bill logic (only runs if all 'required' fields are valid!)
    const companyName = "Ring Phone Company";
    const userName = document.getElementById('textInput4').value;
    const dayMinutes = Number(document.getElementById('numberInput4a').value);
    const nightMinutes = Number(document.getElementById('numberInput4b').value);
    const messages = Number(document.getElementById('numberInput4c').value);

    const dayCost = dayMinutes * 2;
    const nightCost = nightMinutes * 1.5;
    const messagesCost = messages * 0.5;
    const taxes = (dayCost + nightCost + messagesCost) * 0.15;
    const total = dayCost + nightCost + messagesCost + taxes;

    // 1. Clear any previous bill before generating a new one
    resultDisplay4.replaceChildren();

    // 2. Create a bold title element for the company name
    const title = document.createElement('h4');
    title.textContent = companyName;
    resultDisplay4.appendChild(title);

    // 3. List the remaining lines in an array
    const lines = [
        `Customer: ${userName}`,
        `Total day minutes: ${dayMinutes} minutes, R$${dayCost.toFixed(2)}.`,
        `Total night minutes: ${nightMinutes} minutes, R$${nightCost.toFixed(2)}.`,
        `Total messages: ${messages} messages, R$${messagesCost.toFixed(2)}.`,
        `Taxes: R$${taxes.toFixed(2)}`,
        `Total: R$${total.toFixed(2)}`
    ];

    // 4. Loop through the array and append each line followed by a <br>
    lines.forEach(function(lineText) {
        resultDisplay4.appendChild(document.createTextNode(lineText));
        resultDisplay4.appendChild(document.createElement('br'));
    });
});

// my own code from now on

const form5 = document.getElementById('form5');
const resultDisplay5 = document.getElementById('result5');

form5.addEventListener('submit', function(event) {
    event.preventDefault();

    const companyName = "Hometown Bank";
    const userName = document.getElementById('textInput5').value;
    const balance = Number(document.getElementById('numberInput5a').value);
    const overdraft = Number(document.getElementById('numberInput5b').value);

    const baseFee = balance * 0.01;
    const overdraftFee = overdraft * 5;
    const totalFee = baseFee + overdraftFee;

    resultDisplay5.replaceChildren();

    const title = document.createElement('h4');
    title.textContent = companyName;
    resultDisplay5.appendChild(title);

    const lines = [
        `Customer: ${userName}`,
        `Account balance: R$${balance}`,
        `Number of overdrafts: ${overdraft}`,
        `Base fee: R$${baseFee.toFixed(2)}`,
        `Overdraft fee: R$${overdraftFee.toFixed(2)}`,
        `Total fees: R$${totalFee.toFixed(2)}`
    ];

    lines.forEach(function(lineText) {
        resultDisplay5.appendChild(document.createTextNode(lineText));
        resultDisplay5.appendChild(document.createElement('br'));
    });

    const thankYou = document.createElement('h4');
    thankYou.textContent = "Thank you for being our client!";
    resultDisplay5.appendChild(thankYou);
});

const form6 = document.getElementById('form6');
const resultDisplay6 = document.getElementById('result6');

form6.addEventListener('submit', function(event) {
    event.preventDefault();

    const weight = Number(document.getElementById('numberInput6a').value);
    const height = Number(document.getElementById('numberInput6b').value);

    const bmi = weight / (height ** 2);

    resultDisplay6.textContent = `Your BMI is ${bmi.toFixed(2)}.`;    
});

const form7 = document.getElementById('form7');
const resultDisplay7 = document.getElementById('result7');

form7.addEventListener('submit', function(event) {
    event.preventDefault();

    const companyName = "Hazel's Housecleaning Service";
    const userName = document.getElementById('textInput7').value;
    const bathRoom = Number(document.getElementById('numberInput7a').value);
    const otherRoom = Number(document.getElementById('numberInput7b').value);

    const baseFee = 40;
    const bathRoomFee = bathRoom * 15;
    const otherRoomFee = otherRoom * 10;
    const totalFee = baseFee + bathRoomFee + otherRoomFee;

    resultDisplay7.replaceChildren();

    const title = document.createElement('h4');
    title.textContent = companyName;
    resultDisplay7.appendChild(title);

    const lines = [
        `Customer: ${userName}`,
        `Number of bathrooms: ${bathRoom}`,
        `Number of other rooms: ${otherRoom}`,
        `Total charge: R$${totalFee.toFixed(2)}`
    ];

    lines.forEach(function(lineText) {
        resultDisplay7.appendChild(document.createTextNode(lineText));
        resultDisplay7.appendChild(document.createElement('br'));
    });
});

const form8 = document.getElementById('form8');
const resultDisplay8 = document.getElementById('result8');

form8.addEventListener('submit', function(event) {
    event.preventDefault();

    const workHours = Number(document.getElementById('numberInput8a').value);
    const materialCost = Number(document.getElementById('numberInput8b').value);

    const workHoursFee = workHours * 30;
    const materialCostFee = materialCost * 1.2;
    const totalFee = workHoursFee + materialCostFee;

    resultDisplay8.textContent = `Total cost: R$${totalFee.toFixed(2)}.`;    
});

