const form3 = document.getElementById('form3');
const resultDisplay3 = document.getElementById('result3');

form3.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt3 = Number(document.getElementById('numberInput3').value);
    const resultNumber3 = userNumberInt3 * 10;

    resultDisplay3.textContent = `Result: ${resultNumber3.toFixed(2)}.`;    
})

const form4 = document.getElementById('form4');
const resultDisplay4 = document.getElementById('result4');

form4.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt4 = Number(document.getElementById('numberInput4').value);
    const sideArea4 = userNumberInt4 ** 2;
    const cubeArea4 = sideArea4 * 6;
    const cubeVolume4 = userNumberInt4 ** 3;

    resultDisplay4.replaceChildren();
    const lines4 = [
        `Results:`,
        `Side of the cube: ${userNumberInt4}`,
        `Surface area of one side of the cube: ${sideArea4.toFixed(2)}`,
        `Surface area of the cube: ${cubeArea4.toFixed(2)}`,
        `Volume of the cube: ${cubeVolume4.toFixed(2)}`
    ];

    lines4.forEach(function(lineText) {
        result4.appendChild(document.createTextNode(lineText));
        result4.appendChild(document.createElement('br'));
    });

})

const form5 = document.getElementById('form5');
const resultDisplay5 = document.getElementById('result5');

form5.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt5 = Number(document.getElementById('numberInput5').value);
    const hoursWeek5 = userNumberInt5 * 5;
    const hoursYear5 = userNumberInt5 * 252;

    resultDisplay5.replaceChildren();
    const lines5 = [
        `Results:`,
        `Hours worked per day: ${userNumberInt5} hours.`,
        `Hours worked in a 5-day week: ${hoursWeek5} hours.`,
        `Hours worked in a 252-day year: ${hoursYear5} hours`,        
    ];

    lines5.forEach(function(lineText) {
        result5.appendChild(document.createTextNode(lineText));
        result5.appendChild(document.createElement('br'));
    });

})

const form6 = document.getElementById('form6');
const resultDisplay6 = document.getElementById('result6');

form6.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt6a = Number(document.getElementById('numberInput6a').value);
    const userNumberInt6b = Number(document.getElementById('numberInput6b').value);
    const sum6 = userNumberInt6a + userNumberInt6b;
    const difference6 = userNumberInt6a - userNumberInt6b;
    
    resultDisplay6.replaceChildren();
    const lines6 = [
        `The sum between ${userNumberInt6a} and ${userNumberInt6b} is ${sum6}.`,
        `The difference between ${userNumberInt6a} and ${userNumberInt6b} is ${difference6.toFixed(2)}.`,               
    ];

    lines6.forEach(function(lineText) {
        result6.appendChild(document.createTextNode(lineText));
        result6.appendChild(document.createElement('br'));
    });

})

const form7 = document.getElementById('form7');
const resultDisplay7 = document.getElementById('result7');

form7.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt7a = Number(document.getElementById('numberInput7a').value);
    const userNumberInt7b = Number(document.getElementById('numberInput7b').value);
    if (userNumberInt7b > userNumberInt7a) {
        resultDisplay7.textContent = 'Birth year cannot be greater than the current year.';
        return;
    }
    const difference7 = userNumberInt7a - userNumberInt7b;
    
    resultDisplay7.textContent = `The current year is ${userNumberInt7a} and you are ${difference7} years old.`;  

})

document.getElementById('form7b').addEventListener('submit', function(event) {
      event.preventDefault(); 

      const input = document.getElementById('birthdate').value;
      const resultElement = document.getElementById('result7b');

      if (!input) return;

      // Split "YYYY-MM-DD" to avoid UTC timezone offset issues
      const [birthYear, birthMonth, birthDay] = input.split('-').map(Number);

      const today = new Date();
      let currentYear = today.getFullYear();
      let currentMonth = today.getMonth() + 1; // Months are 0-indexed
      let currentDay = today.getDate();

      // Check if the birthdate is in the future
      if (
        birthYear > currentYear ||
        (birthYear === currentYear && birthMonth > currentMonth) ||
        (birthYear === currentYear && birthMonth === currentMonth && birthDay > currentDay)
      ) {
        resultElement.textContent = "Please select a birthdate in the past.";
        return;
      }

      // Borrow days from the previous month if currentDay < birthDay
      if (currentDay < birthDay) {
        currentMonth -= 1;
        // Day 0 of the current month gives the last day of the previous month
        const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
        currentDay += daysInPrevMonth;
      }

      // Borrow months from the current year if currentMonth < birthMonth
      if (currentMonth < birthMonth) {
        currentYear -= 1;
        currentMonth += 12;
      }

      const years = currentYear - birthYear;
      const months = currentMonth - birthMonth;
      const days = currentDay - birthDay;

      resultElement.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
    });



function payment8() {
    let userNumber8a = document.getElementById('numberInput8a');
    let userNumberInt8a = Number(userNumber8a.value);
    let userNumber8b = document.getElementById('numberInput8b');
    let userNumberInt8b = Number(userNumber8b.value);
    let grossPay8 = userNumberInt8a * userNumberInt8b;
    let taxes8 = grossPay8 * 0.1;
    let netPay8 = grossPay8 - taxes8;
    let resultDisplay8a = document.getElementById('result8a');
    resultDisplay8a.textContent = userNumberInt8a;
    let resultDisplay8b = document.getElementById('result8b');
    resultDisplay8b.textContent = grossPay8.toFixed(2);
    let resultDisplay8c = document.getElementById('result8c');
    resultDisplay8c.textContent = taxes8.toFixed(2);
    let resultDisplay8d = document.getElementById('result8d');
    resultDisplay8d.textContent = netPay8.toFixed(2);
}

function exchangeRate9() {
    let userNumberInt9 = Number(document.getElementById('numberInput9').value);
    let dollar9 = userNumberInt9 / 5.78;
    let euro9 = userNumberInt9 / 6.22;
    let resultDisplay9a = document.getElementById('result9a');
    resultDisplay9a.textContent = dollar9.toFixed(2);
    let resultDisplay9b = document.getElementById('result9b');
    resultDisplay9b.textContent = euro9.toFixed(2);
}

function minutesSeconds10() {
    let userNumberInt10 = Number(document.getElementById('numberInput10').value);
    let minutes10 = Math.floor(userNumberInt10 / 60);
    let seconds10 = userNumberInt10 % 60;
    let resultDisplay10 = document.getElementById('result10');
    resultDisplay10.textContent = `${userNumberInt10} equals to ${minutes10} minutes and ${seconds10} seconds.`;
}
