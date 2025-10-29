let history = [];

const getnumbers = () => {
    const num1 = parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    return [num1, num2];
}

const add = () => {
    
    const [num1, num2] = getnumbers();
    const output = num1+ num2;
    
    displayResult(output);
    addHistory(num1, num2, '+', output);
}

const subtract = () => {
    const [num1, num2] = getnumbers();
    const output = num1-num2;
    displayResult(output);
    addHistory(num1, num2, '-', output);
}

const multiply = () => {
    const [num1, num2] = getnumbers();
    const output = num1* num2;
    displayResult(output);
    addHistory(num1, num2, '*', output);
}

const divide = () => {
    const [num1, num2] = getnumbers();
    const output  = num1/ num2;
    displayResult(output);
    addHistory(num1, num2, '/', output);
}

displayResult = (value) => {
    document.getElementById("result").textContent = value;
    
}

const addHistory = (num1, num2, operation, output) => {
    const entry = `${num1} ${operation} ${num2} = ${output}`
    history.push(entry);

    displayHistory();
}

const displayHistory = () => {
    // Get the <ul> element from HTML
    const historyList = document.getElementById("historyList");
    
    // Clear old list
    historyList.innerHTML = '';
    
    // Loop through history array
    history.forEach((entry) => {
        // Create new <li> element
        const li = document.createElement('li');
        
        // Set the text
        li.textContent = entry;
        
        // Add to the list
        historyList.appendChild(li);
    });
}

// Bonus: Clear history function
const clearHistory = () => {
    history = []; // Empty the array
    displayHistory(); // Update display
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('result').textContent = '';

}