// ----------------- USER AUTH ----------------- //

// Register User
function registerUser() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  localStorage.setItem('user', JSON.stringify({ name, email, password }));
  alert('Signup successful!');
  window.location.href = "index.html"; // redirect to login
  return false;
}

// Login User
function loginUser() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const user = JSON.parse(localStorage.getItem('user'));

  if (user && user.email === email && user.password === password) {
    alert('Login successful!');
    window.location.href = "home.html";
  } else {
    alert('Invalid email or password.');
  }
  return false;
}

// Logout
function logoutUser() {
  alert("Logged out successfully!");
  window.location.href = "index.html";
}



// ----------------- APPOINTMENT CRUD ----------------- //

// Add Appointment
function addData() {
  const name = document.getElementById('dataName').value;
  const age = document.getElementById('dataAge').value;
  const gender = document.getElementById('dataGender').value;
  const doctor = document.getElementById('dataDoctor').value;
  const date = document.getElementById('dataDate').value;
  const time = document.getElementById('dataTime').value;
  const problem = document.getElementById('dataProblem').value;

  if (!name || !age || !gender || !doctor || !date || !time || !problem) {
    alert("Please fill all fields!");
    return false;
  }

  let records = JSON.parse(localStorage.getItem('records')) || [];
  records.push({ name, age, gender, doctor, date, time, problem });
  localStorage.setItem('records', JSON.stringify(records));

  alert("Appointment booked!");
  loadData();
  document.getElementById("appointmentForm").reset();
  return false;
}

// Show Appointments
function loadData() {
  const dataList = document.getElementById('dataList');
  if (!dataList) return;

  const records = JSON.parse(localStorage.getItem('records')) || [];
  dataList.innerHTML = '';

  if (records.length === 0) {
    dataList.innerHTML = "<p>No appointments found.</p>";
    return;
  }

  records.forEach((item, index) => {
    dataList.innerHTML += `
      <li>
        <b>${item.name}</b> (${item.age}, ${item.gender})<br>
        Doctor: ${item.doctor}<br>
        Date: ${item.date} | Time: ${item.time}<br>
        Problem: ${item.problem}<br>
        <button onclick="deleteData(${index})">Delete</button>
      </li><hr>`;
  });
}

// Delete Appointment
function deleteData(index) {
  let records = JSON.parse(localStorage.getItem('records')) || [];
  if (confirm("Are you sure you want to delete this appointment?")) {
    records.splice(index, 1);
    localStorage.setItem('records', JSON.stringify(records));
    loadData();
  }
}

// ----------------- FILTER & SEARCH ----------------- //

// Search by patient name
function filterData() {
  const search = document.getElementById('search').value.toLowerCase();
  const records = JSON.parse(localStorage.getItem('records')) || [];
  const dataList = document.getElementById('dataList');
  dataList.innerHTML = '';

  let filtered = records.filter(item => 
    item.name.toLowerCase().includes(search) ||
    item.doctor.toLowerCase().includes(search) ||
    item.problem.toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    dataList.innerHTML = "<p>No matching records found.</p>";
    return;
  }

  filtered.forEach((item, index) => {
    dataList.innerHTML += `
      <li>
        <b>${item.name}</b> (${item.age}, ${item.gender})<br>
        Doctor: ${item.doctor}<br>
        Date: ${item.date} | Time: ${item.time}<br>
        Problem: ${item.problem}<br>
        <button onclick="deleteData(${index})">Delete</button>
      </li><hr>`;
  });
}

// Auto-load data on page load
window.onload = loadData;
