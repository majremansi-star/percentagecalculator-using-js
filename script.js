var loginform = document.querySelector('#loginform');
var name = document.querySelector('#fullname');
var marks = document.querySelectorAll('input[name="marks"]');

loginform.addEventListener('submit', (event) => {
    event.preventDefault();

    var subject1 = parseInt(marks[0].value) ;
    var subject2 = parseInt(marks[1].value) ;
    var subject3 = parseInt(marks[2].value) ;
    var subject4 = parseInt(marks[3].value) ;
    var subject5 = parseInt(marks[4].value) ;

    var total = subject1 + subject2 + subject3 + subject4 + subject5;
    var percentage = (total / 500) * 100;

    document.querySelector('#result').textContent =`You have got ${ percentage.toFixed(2) }%`;
});


 