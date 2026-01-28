const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
if(!loggedUser){
    window.location.href = 'index.html';
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('loggedUser');
    window.location.href = 'index.html';
});

// بيانات وهمية
let students = JSON.parse(localStorage.getItem('students')) || [];
let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
let classesData = JSON.parse(localStorage.getItem('classes')) || [];
let payments = JSON.parse(localStorage.getItem('payments')) || [];

document.getElementById('studentsCard').addEventListener('click', () => {
    const content = students.map((s, i) => `<p>${i+1}. ${s.name}</p>`).join('') || "<p>لا يوجد طلاب</p>";
    document.getElementById('contentArea').innerHTML = `<h2>قائمة الطلاب</h2>${content}<button onclick="addStudent()">إضافة طالب</button>`;
});

function addStudent(){
    const name = prompt("أدخل اسم الطالب:");
    if(name){
        students.push({name});
        localStorage.setItem('students', JSON.stringify(students));
        document.getElementById('studentsCard').click();
    }
}

// نفس الفكرة يمكن تطبيقها على المدرسين، الحصص والمدفوعات
