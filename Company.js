class Company {
    constructor() {
        this._employees = [];
    }


    get employees() {
        return [...this._employees];
    }

    addEmployee(employee) {
        if (this._employees.findIndex(e => e.id === employee.id) === -1) {
            this._employees.push(employee);
            return true;
        }
        return false;
    }

    removeEmployee(id) {
        const index = this._employees.findIndex(e => e.id === id);
        if (index !== -1) {
            this._employees.splice(index, 1);
        }
        return index !== -1;
    }

    get size() {
        return this._employees.length;
    }

    get minAge() {
        if (this._employees.length === 0) return 0;
        return Math.min(...this._employees.map(e => e.age));
    }

    get maxAge() {
        if (this._employees.length === 0) return 0;
        return Math.max(...this._employees.map(e => e.age));
    }

    get averageAge() {
        const totalAge = this._employees.reduce((sum, e) => sum + e.age, 0);
        return totalAge / this._employees.length;
    }

    get totalSalary() {
        return this._employees.reduce((sum, e) => sum + e.salary, 0);
    }

    get averageSalary() {
        return this.totalSalary / this._employees.length;
    }
}