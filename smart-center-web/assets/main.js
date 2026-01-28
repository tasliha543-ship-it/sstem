document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // بيانات وهمية لتسجيل الدخول
    const users = [
        {username: 'admin', password: '1234', role: 'admin'},
        {username: 'teacher', password: '1234', role: 'teacher'}
    ];

    const user = users.find(u => u.username === username && u.password === password);

    if(user){
        localStorage.setItem('loggedUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    } else {
        document.getElementById('error-msg').innerText = 'اسم المستخدم أو كلمة المرور خاطئة';
    }
});
