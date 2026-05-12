let display = document.getElementById("display");

function append(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

function clearAll() {
    display.innerText = "0";
}

function deleteLast() {
    let text = display.innerText;
    if (text.length === 1) {
        display.innerText = "0";
    } else {
        display.innerText = text.slice(0, -1);
    }
}
