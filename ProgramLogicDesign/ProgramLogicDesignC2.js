// this is Google's suggestion for improvement, original code in C2a file
const form4 = document.getElementById('form4');
const billResult4 = document.getElementById('billResult4');

form4.addEventListener('submit', function(event) {
    event.preventDefault(); // 1. Stop the browser from reloading the page

    // 2. Run bill logic (only runs if all 'required' fields are valid!)
    const companyName = "Ring Phone Company";
    const userName = document.getElementById('textInput1').value;
    const dayMinutes = Number(document.getElementById('numberInput1a').value);
    const nightMinutes = Number(document.getElementById('numberInput1b').value);
    const messages = Number(document.getElementById('numberInput1c').value);

    const dayCost = dayMinutes * 2;
    const nightCost = nightMinutes * 1.5;
    const messagesCost = messages * 0.5;
    const taxes = (dayCost + nightCost + messagesCost) * 0.15;
    const total = dayCost + nightCost + messagesCost + taxes;

    // 1. Clear any previous bill before generating a new one
    billResult4.replaceChildren();

    // 2. Create a bold title element for the company name
    const title = document.createElement('h4');
    title.textContent = companyName;
    billResult4.appendChild(title);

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
        billResult4.appendChild(document.createTextNode(lineText));
        billResult4.appendChild(document.createElement('br'));
    });
});

