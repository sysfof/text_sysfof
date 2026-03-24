fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(users => {
    let html = "";
    users.slice(0, 9).foreach(user => {
        html})})