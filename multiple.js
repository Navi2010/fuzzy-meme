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
    var sql = "INSERT INTO Student(Student_ID, Student_FirstName, Student_LastName, Student_City, Student_Grade) VALUES ?";
    var values = [
        [101, 'Teenu', 'Prashant', 'Maduri', '5'],
        [103, 'Chintu', 'Prakash', 'Chennai', '6'],
        [107, 'Caral', 'Smith', 'Texas', '12'],
        [109, 'Riya', 'Gupta', 'Pune', '9'],
        [102, 'Teka', 'Prashant', 'Bangalore', '8']
    ];
    connection.query(sql,[values], function(err, result){
        if(err) throw err;
        console.log('Multiple Data inserted in the database');
    });
});