console.log("hello world");

function addition(){
    // gets the number value of the first input
    const inputOne = document.getElementById('first-number');
    const numOne = Number(inputOne.value);

    // gets the number value of the second input
    const inputTwo = document.getElementById('second-number');
    const numTwo = Number(inputTwo.value);

    // calculates the sum of the two numbers
    let result = numOne + numTwo;

    // append the result to the id output, if the result is negative then color turns red
    if (result < 0){
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color = "black"; 
    }

    document.getElementById("output").innerHTML=String(result);

}

function subtraction(){
    // gets the number value of the first input
    const inputOne = document.getElementById('first-number');
    const numOne = Number(inputOne.value);

    // gets the number value of the second input
    const inputTwo = document.getElementById('second-number');
    const numTwo = Number(inputTwo.value);

    // calculates the difference of the two numbers
    let result = numOne - numTwo;

    // append the result to the id output, if the result is negative then color turns red
    if (result < 0){
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color = "black"; 
    }

    document.getElementById("output").innerHTML=String(result);
}

function multiply(){
    // gets the number value of the first input
    const inputOne = document.getElementById('first-number');
    const numOne = Number(inputOne.value);

    // gets the number value of the second input
    const inputTwo = document.getElementById('second-number');
    const numTwo = Number(inputTwo.value);

    // calculates the product of the two numbers
    let result = numOne * numTwo;

    // append the result to the id output, if the result is negative then color turns red
    if (result < 0){
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color = "black"; 
    }

    document.getElementById("output").innerHTML=String(result);
}

function divide(){
    // gets the number value of the first input
    const inputOne = document.getElementById('first-number');
    const numOne = Number(inputOne.value);

    // gets the number value of the second input
    const inputTwo = document.getElementById('second-number');
    const numTwo = Number(inputTwo.value);

    // calculates the quotient of the two numbers
    let result = numOne / numTwo;

    // append the result to the id output, if the result is negative then color turns red
    if (result < 0){
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color = "black";
    } 

    document.getElementById("output").innerHTML=String(result);
}

function power(){
    // gets the number value of the first input
    const inputOne = document.getElementById('first-number');
    const numOne = Number(inputOne.value);

    // gets the number value of the second input
    const inputTwo = document.getElementById('second-number');
    let numTwo = Number(inputTwo.value);

    // handles case where second number is negative
    if (numTwo < 0){
        numTwo = numTwo * -1;
    }

    let result = 1;
    // calculates the power of the first raised to the second
    for (let i = 0; i < numTwo; i++){
        result = result * numOne;
    }

    // if the second number is negative, the result is the reciprocal 
    if (Number(inputTwo.value) < 0){
        result = 1/ result;
    }

    // append the result to the id output, if the result is negative then color turns red
    if (result < 0){
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color = "black"; 
    }

    document.getElementById("output").innerHTML=String(result);
}

function clearInputs(){
    document.getElementById('first-number').value = '';
    document.getElementById('second-number').value = '';
    document.getElementById('output').innerHTML = '';
    document.getElementById("output").style.color = "black";
}
