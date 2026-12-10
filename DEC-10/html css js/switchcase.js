let department = "IT";

switch(department){
    case "Finance":
        console.log("Finance department");
        break;
    case "HR":
        console.log("HR department");
        break;
    case "IT":
        console.log("IT department");
        break;
    default:
        console.log("Department not recognized");
}

// here IT will be found in 1 execution cycle but if it was written using if else then first check with finance then hr then IT so 3 execution cycles would be needed