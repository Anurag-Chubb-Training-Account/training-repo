// global scope
let companyName = "Tech Solutions";

function displayCompany(){
    console.log(companyName);
}
displayCompany();

console.log(companyName);


// function scope
function displayEmployee(){
    let employeeName = "Raghav";
    console.log(employeeName);
}

displayEmployee();
console.log(employeeName); // ReferenceError

// block scope
if(true){
    let salary = 65000;
    const bonus = 10000;
    console.log(bonus);
    console.log(salary);
}
console.log(salary); // ReferenceError
console.log(bonus); // ReferenceError