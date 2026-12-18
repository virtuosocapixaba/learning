const form3 = document.getElementById('form3');
const result3 = document.getElementById('result3');

form3.addEventListener('submit', function(event) {
    event.preventDefault();

    const userNumberInt3 = Number(document.getElementById('numberInput3').value);
    const resultNumber3 = userNumberInt3 * 10;

    result3.replaceChildren();
    const resultDisplay3 = document.getElementById('result3');
    resultDisplay3.textContent = `Result: ${resultNumber3.toFixed(2)}.`;

})

function multiply4() {
    let userNumber4 = document.getElementById('numberInput4');
    let userNumberInt4 = Number(userNumber4.value);
    let sideCubeDisplay4 = document.getElementById('result4a');
    sideCubeDisplay4.textContent = userNumberInt4;
    let sideArea4 = userNumberInt4 ** 2;
    let sideAreaDisplay4 = document.getElementById('result4b');
    sideAreaDisplay4.textContent = sideArea4;
    let cubeArea4 = sideArea4 * 6;
    let cubeAreaDisplay4 = document.getElementById('result4c');
    cubeAreaDisplay4.textContent = cubeArea4;
    let cubeVolume4 = userNumberInt4 ** 3;
    let cubeVolumeDisplay4 = document.getElementById('result4d');
    cubeVolumeDisplay4.textContent = cubeVolume4;                
}

function hoursWorked5() {
    let userNumber5 = document.getElementById('numberInput5');
    let userNumberInt5 = Number(userNumber5.value);
    let hoursDayDisplay5 = document.getElementById('result5a');
    hoursDayDisplay5.textContent = userNumberInt5;
    let hoursWeek5 = userNumberInt5 * 5;
    let hoursWeekDisplay5 = document.getElementById('result5b');
    hoursWeekDisplay5.textContent = hoursWeek5;
    let hoursYear5 = userNumberInt5 * 252;
    let hoursYearDisplay5 = document.getElementById('result5c');
    hoursYearDisplay5.textContent = hoursYear5;
}

function sumDifference6() {
    let userNumber6a = document.getElementById('numberInput6a');
    let userNumberInt6a = Number(userNumber6a.value);
    let userNumber6b = document.getElementById('numberInput6b');
    let userNumberInt6b = Number(userNumber6b.value);
    let sum6 = userNumberInt6a + userNumberInt6b;
    let sumDisplay6 = document.getElementById('result6a');
    sumDisplay6.textContent = `The sum between ${userNumberInt6a} and ${userNumberInt6b} is ${sum6}`;
    let difference6 = userNumberInt6a - userNumberInt6b;
    let differenceDisplay6 = document.getElementById('result6b');
    differenceDisplay6.textContent = `The difference between ${userNumberInt6a} and ${userNumberInt6b} is ${difference6}`;
}

function yearAge7() {
    let userNumber7a = document.getElementById('numberInput7a');
    let userNumberInt7a = Number(userNumber7a.value);
    let userNumber7b = document.getElementById('numberInput7b');
    let userNumberInt7b = Number(userNumber7b.value);
    let difference7 = userNumberInt7a - userNumberInt7b;
    let differenceDisplay7 = document.getElementById('result7');
    differenceDisplay7.textContent = `We are in ${userNumberInt7a} and you are ${difference7} years old.`;
}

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
