// admin.js - handles admin dashboard actions
const students = [
 {name:'Abakabegna Teshome', username:'abakabegna', password:'pass123'},
 {name:'Amanuel Tolessa', username:'amanuelt', password:'pass123'},
 {name:'Hunde Dereje', username:'hunded', password:'pass123'},
 {name:'Zeyneb Fikrdin', username:'zeyneb', password:'pass123'},
 {name:'Bontu Mulata', username:'bontum', password:'pass123'},
 {name:'Marsimoi Abebe', username:'marsimoi', password:'pass123'},
 {name:'Amanuel Kinfu', username:'amanuelk', password:'pass123'},
 {name:'Israel Mengstu', username:'israelm', password:'pass123'}
];

function loadStudents() {
  const tbody = document.getElementById('students-list');
  tbody.innerHTML = '';
  students.forEach((student, index) => {
    tbody.innerHTML += `<tr>
      <td>${student.name}</td>
      <td>${student.username}</td>
      <td><button onclick="resetPassword(${index})">Reset Password</button></td>
    </tr>`;
  });
}

function resetPassword(index) {
  const newPass = prompt('Enter new password for ' + students[index].name, 'pass123');
  if(newPass){
    students[index].password = newPass;
    alert('Password reset to: ' + newPass);
  }
}

window.onload = loadStudents;
