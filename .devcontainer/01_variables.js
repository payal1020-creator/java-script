const accountId = 144553
let accountEmail = "payal@google.com"
var accountPassword = "13345"
accountCity = "mirzapur"
let accountState;

// accountId = 2 // not allowed


accountEmail = "pg@pg.com"
accountPassword = "25462121"
accountCity = "Bengaluru"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])