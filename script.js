// Fetch and display data
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        displayData(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Display data in the list
function displayData(data) {
    const dataList = document.getElementById('data-list');
    dataList.innerHTML = '';
    data.forEach(item => {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = `Name: ${item.name}, Age: ${item.age}, Income: ${item.income}, Score: ${item.score}`;
        dataList.appendChild(li);
    });
}

// Handle form submission
document.getElementById('data-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const age = parseInt(document.getElementById('age').value);
    const income = parseInt(document.getElementById('income').value);
    const score = parseInt(document.getElementById('score').value);

    try {
        const response = await fetch('/api/data', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, age, income, score })
        });
        if (response.ok) {
            fetchData(); // Refresh data
            document.getElementById('data-form').reset();
        }
    } catch (error) {
        console.error('Error adding data:', error);
    }
});

// Load data on page load
fetchData();