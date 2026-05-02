const personId = document.getElementById('personId');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const birthdate = document.getElementById('birthdate');
const salary = document.getElementById('salary');
const addPerson = document.getElementById('addPerson');
const personsList = document.getElementById('personsList');
const stats = document.getElementById('stats');
const firm = new Company();
addPerson.onclick = addNewPerson;

function addNewPerson() {
    if (personId.value && firstName.value && lastName.value && birthdate.value && salary.value) {
        const person = new Employee(personId.value, firstName.value, lastName.value, birthdate.value, salary.value)
        if (firm.addEmployee(person)) {
            const idPerson = personId.value.trim()
            const text = `ID: ${idPerson}, First Name: ${firstName.value.trim()}, Last Name: ${lastName.value.trim()}, Age: ${person.age}, Salary ${salary.value.trim()}`;
            const li = document.createElement('li');
            li.dataset.id = idPerson;
            const btnDel = createButtonDel();
            li.append(text, btnDel);
            personsList.append(li);
            personId.value = '';
            firstName.value = '';
            lastName.value = '';
            birthdate.value = '';
            salary.value = '';
            statistic();
        } else {
            alert('Change "id"');
        }
    } else {
        alert('Fill in all fields');
    }

}

function statistic() {
    if (firm.employees.length > 0) {
        const text = `Min age: ${firm.minAge}, Max age: ${firm.maxAge}, Average age: ${Math.round(firm.averageAge)}, Total salary; ${firm.totalSalary}, Average salary: ${Math.round(firm.averageSalary)}, Total number of employees: ${firm.size}`;
        stats.innerHTML = `<h2>Statistics</h2><p>${text}</p>`;
    } else {
        stats.innerHTML = `<h2>Statistics</h2><p></p>`;
    }
}