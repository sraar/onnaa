function toggleDarkMode(){
  document.body.classList.toggle('dark-mode');
}

function changeLanguage(){
  const lang = document.getElementById('language-select').value;
  alert(`Language switched to ${lang === 'en' ? 'English' : 'Afaan Oromo'} (Demo only)`);
  // Here you would add actual multi-language content switching
}

function changePassword(){
  const oldPass = document.getElementById('old-password').value;
  const newPass = document.getElementById('new-password').value;
  const confirmPass = document.getElementById('confirm-password').value;

  if(!oldPass || !newPass || !confirmPass){
    alert('Please fill all password fields.');
    return;
  }
  if(newPass !== confirmPass){
    alert('New passwords do not match.');
    return;
  }
  // Demo: Assume oldPass is 'pass123' for student
  if(oldPass !== 'pass123'){
    alert('Old password is incorrect.');
    return;
  }
  alert('Password changed successfully (demo only).');
}
