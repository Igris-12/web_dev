
function factorial_recursive(){
    let n = document.getElementById('fact_input').value;
    let factorial = calculate_fact(n);
    fact_output.value = factorial;
}

function calculate_fact(num){

    if(num===0){
        return 1;
    }
    else if(num===1){
        return 1;
    }
    else{
        return num*calculate_fact(num-1);
    }
}

function armstrong() {
    // 1. Get the input value (which is a string)
    let n_str = document.getElementById('arm_input').value;
    
    // 2. Convert the string to a number for calculation and comparison
    let n_num = parseInt(n_str); 
    
    // 3. Get the length from the string version
    let num_digits = n_str.length;
    let sum = 0;

    // 4. Loop through the string, one character at a time
    for (let i = 0; i < num_digits; i++) {
        // Convert the character (e.g., "5") to a number (e.g., 5)
        const digit = parseInt(n_str[i]);
        
        // Add (digit ^ number_of_digits) to the sum
        sum += Math.pow(digit, num_digits);
    }

    // 5. Get the output element
    let outputElement = document.getElementById('arm_output');

    // 6. Compare NUMBER to NUMBER
    if (sum === n_num) {
        // 7. Use .value to set the text of the input box
        outputElement.value = "Armstrong Number";
    } else {
        // 7. Use .value to set the text of the input box
        outputElement.value = "Not an Armstrong number";
    }
}

function leap_year(){
    let year_str = document.getElementById('leap_input').value;
    let num_year = parseInt(year_str);
    let output = document.getElementById('leap_output');

    if((num_year%4 === 0 && num_year%100 !== 0)|| num_year%400 === 0){
        output.value = "Leap Year!";
    }
    else{
        output.value = "Not a Leap Year";
    }
}

function prime(){
    let num_str = document.getElementById('prime_input').value;
    let num = parseInt(num_str);
    let count = 0;
    output = document.getElementById('prime_output');
    for(let i=1;i<=num/2;i++){

        if(num===2){
            output.value = "It's a Prime Number!";
            break;
        }
        else if(num%i === 0){
            count+=1;
        }


    }
    if(count===1 || count===0){
        output.value = "It's a Prime number!"
    }
    else{
        output.value = "Not a Prime Nunber";
    }
}