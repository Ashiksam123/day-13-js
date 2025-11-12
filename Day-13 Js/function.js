async function getWeather() {
    let city = document.getElementById("city").value.trim();
    let weatherField = document.getElementById("weather");
    let iconField = document.getElementById("icon");
    if (!city) {
        weatherField.textContent = "Please enter a city name.";
        return;
    }
    weatherField.textContent = "Fetching weather...";
    iconField.style.display = "none";
    const apiKey = "0e2ffc16a6efd774caf9dbdabc9125bb"; // Replace with your 
    const apiUrl =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey} 
&units=metric`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        if (data.cod !== 200) {
            weatherField.textContent = "City not found!";
            return;
        } 
        let temp = data.main.temp;
        let description = data.weather[0].description;
        let icon = `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
        weatherField.textContent = `🌡️ ${temp}°C - ${description}`;
        iconField.src = icon;
        iconField.style.display = "block";
    } catch (error) {
        weatherField.textContent = "Error fetching weather data!";
        console.error(error);
    }
} 

// smp-2

// Fetch and display employees
async function fetchEmployees() {
  const response = await fetch('employees.json');
  const employees = await response.json();
  displayEmployees(employees);
}

// Display employees in the DOM
function displayEmployees(employees) {
  const list = document.getElementById('employee-list');
  list.innerHTML = '';
  
  employees.forEach(emp => {
    const div = document.createElement('div');
    div.className = 'employee';
    div.innerHTML = `
      <span>${emp.name} - ${emp.role}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;
    list.appendChild(div);
  });
}

// Add new employee
document.getElementById('employee-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const role = document.getElementById('role').value;
  
  const newEmployee = { id: Date.now(), name, role };
  
  // Normally, you'd send this to a backend API to update employees.json
  // For demo purposes, we'll just log it
  console.log('Adding employee:', newEmployee);
  
  // Refresh list (simulate update)
  fetchEmployees();
});

// Delete employee
function deleteEmployee(id) {
  // Normally, you'd send a DELETE request to backend API
  console.log('Deleting employee with id:', id);
  
  // Refresh list (simulate update)
  fetchEmployees();
}

// Initial load
fetchEmployees();

// mp-1
let tasks = [];

// Fetch tasks from JSON
async function fetchTasks() {
  const response = await fetch('tasks.json');
  tasks = await response.json();
  displayTasks(tasks);
}

// Display tasks
function displayTasks(list) {
  const container = document.getElementById('task-list');
  container.innerHTML = '';

  list.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.task}</span>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;
    container.appendChild(li);
  });
}

// Add new task
document.getElementById('task-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('task-input');
  const newTask = { id: Date.now(), task: input.value, completed: false };
  tasks.push(newTask);
  displayTasks(tasks);
  input.value = '';
});

// Toggle task completion
function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  displayTasks(tasks);
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  displayTasks(tasks);
}

// Initial load
fetchTasks();


// mp-2
const apiKey = "YOUR_OMDB_API_KEY"; // Replace with your OMDb API key

document.getElementById("search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const movieTitle = document.getElementById("movie-input").value;
  const movieDetails = document.getElementById("movie-details");

  try {
    const response = await fetch(`https://www.omdbapi.com/?t=${movieTitle}&apikey=${apiKey}`);
    const data = await response.json();

    if (data.Response === "True") {
      movieDetails.innerHTML = `
        <h2>${data.Title} (${data.Year})</h2>
        <p><strong>Plot:</strong> ${data.Plot}</p>
        <img src="${data.Poster}" alt="Movie Poster">
      `;
    } else {
      movieDetails.innerHTML = `<p>Movie not found. Try another title!</p>`;
    }
  } catch (error) {
    movieDetails.innerHTML = `<p>Error fetching movie details. Please try again later.</p>`;
    console.error(error);
  }
});
