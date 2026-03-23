function calculate() {
    let input1 = parseFloat(document.getElementById("firstnumber").value);
    let input2 = parseFloat(document.getElementById("secondnumber").value);
    let operator = document.getElementById("operator").value;
    if (operator == "+") {
        let answer = input1 + input2
        document.getElementById("answer").innerHTML = answer;
    } 
    else if (operator == "*") {
        let answer = input1 * input2
        document.getElementById("answer").innerHTML = answer;
    }
    else if (operator == "-") {
        let answer = input1 - input2
        document.getElementById("answer").innerHTML = answer;
    }
    else if (operator == "/") {
        let answer = input1 / input2
        document.getElementById("answer").innerHTML = answer;
    }5
}