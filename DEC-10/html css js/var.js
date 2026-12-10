var salary = 50000;

if(true){
    var salary = 80000;
    console.log("Inside block: ", salary);
}

console.log("Outside block: ", salary);

// 3. Comparison
// Feature	                            var	             let
// Redeclaration in same scope	        Allowed	        Not allowed
// Reassignment	                        Allowed	        Allowed
// Block scope	                        No	            Yes
// Function scope	                    Yes	            Yes