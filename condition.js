var mysql = require("mysql");

var connection = mysql.createConnection({
    host:'sql5.freesqldatabase.com',
    user:'sql5799396',
    password:'wG3M4iDZFb',
    database:'sql5799396'
});
connection.connect((err) =>{
    if(err) throw err
    console.log("connected");
    connection.query("SELECT Student_FirstName, Student_LastName FROM Student WHERE Student_FirstName = 'Navya'", function(err, result, fields){
        if(err) throw err;
        console.log(result);
    });
});