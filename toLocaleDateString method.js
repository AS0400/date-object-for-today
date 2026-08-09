let today = new Date();

let result = today.toLocaleDateString("en-GB",{
    year:"numeric",
    month:"2-digit",
    day:"2-digit"
});

console.log(result);
