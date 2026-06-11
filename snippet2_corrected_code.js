/**
 * @typedef {Object} Employee
 * @property {number} id - Unique identifier for the employee.
 * @property {string} name - Name of the employee.
 * @property {number} age - Age of the employee.
 * @property {string} department - Department the employee belongs to.
 * @property {number} salary - Annual salary of the employee.
 */

/**
 * Enterprise Class representing an Employee Management System.
 * Uses a Map data structure for high-performance O(1) lookups and simulates
 * asynchronous database/API behavior.
 */
class EmployeeManager {
    /**
     * Initializes the manager with seed data. Converts data to an internal Map.
     * @param {Employee[]} [initialEmployees=[]] - Optional initial dataset.
     */
    constructor(initialEmployees = []) {
        /**
         * Internal state stored in a Map [id -> employeeObject] for fast lookups.
         * @type {Map<number, Employee>}
         * @private
         */
        this._employees = new Map();
        
        /**
         * Tracks the next available auto-increment ID.
         * @type {number}
         * @private
         */
        this._nextId = 1;

        // Hydrate initial seed data securely
        initialEmployees.forEach(emp => {
            const clonedEmp = structuredClone(emp);
            this._employees.set(clonedEmp.id, clonedEmp);
            if (clonedEmp.id >= this._nextId) {
                this._nextId = clonedEmp.id + 1;
            }
        });
    }

    // --- PRIVATE UTILITIES ---

    /**
     * Simulates network/database latency delay.
     * @private
     * @param {number} [ms=50] - Latency duration in milliseconds.
     * @returns {Promise<void>}
     */
    _simulateNetworkDelay(ms = 50) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Validates if a value is a positive integer.
     * @private
     * @param {*} value - Value to test.
     * @param {string} paramName - Name of the parameter for error tracing.
     */
    _validatePositiveNumber(value, paramName) {
        if (typeof value !== 'number' || isNaN(value) || value <= 0) {
            throw new TypeError(`Parameter "${paramName}" must be a positive number.`);
        }
    }

    /**
     * Validates if a string parameter is valid and non-empty.
     * @private
     * @param {*} value - Value to test.
     * @param {string} paramName - Name of the parameter for error tracing.
     */
    _validateString(value, paramName) {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new TypeError(`Parameter "${paramName}" must be a non-empty string.`);
        }
    }

    /**
     * Helper to export Map values back into a clean array structure.
     * @private
     * @returns {Employee[]}
     */
    _getValuesAsArray() {
        return Array.from(this._employees.values());
    }

    // --- SYSTEM OPERATIONS (CRUD) ---

    /**
     * Retrieves all employees currently managed.
     * @returns {Promise<Employee[]>} A deep clone of the entire employee list.
     */
    async getAllEmployees() {
        await this._simulateNetworkDelay();
        return structuredClone(this._getValuesAsArray());
    }

    /**
     * Prints all managed employees to the console.
     * @returns {Promise<void>}
     */
    async displayAllEmployees() {
        await this._simulateNetworkDelay();
        this._getValuesAsArray().forEach(emp => console.log(structuredClone(emp)));
    }

    /**
     * Finds a single employee matching a unique ID in O(1) time complexity.
     * @param {number} id - Unique employee ID.
     * @returns {Promise<Employee|null>} Copy of the employee object or null if missing.
     */
    async findEmployeeById(id) {
        this._validatePositiveNumber(id, 'id');
        await this._simulateNetworkDelay();
        
        const emp = this._employees.get(id);
        return emp ? structuredClone(emp) : null;
    }

    /**
     * Filters and returns employees belonging to a specific department.
     * @param {string} department - Name of the department.
     * @returns {Promise<Employee[]>} Matches found.
     */
    async getEmployeesByDepartment(department) {
        this._validateString(department, 'department');
        await this._simulateNetworkDelay();

        const targetDept = department.toLowerCase();
        const matches = this._getValuesAsArray().filter(
            emp => emp.department.toLowerCase() === targetDept
        );
        return structuredClone(matches);
    }

    /**
     * Inserts a brand new employee configuration record into the database pool with an auto-incremented ID.
     * @param {Omit<Employee, 'id'>} employeeData - Payload containing employee details.
     * @returns {Promise<Employee>} The newly recorded employee object.
     */
    async addNewEmployee(employeeData) {
        if (!employeeData || typeof employeeData !== 'object') {
            throw new TypeError('Employee details object must be provided.');
        }
        this._validateString(employeeData.name, 'name');
        this._validatePositiveNumber(employeeData.age, 'age');
        this._validateString(employeeData.department, 'department');
        this._validatePositiveNumber(employeeData.salary, 'salary');

        await this._simulateNetworkDelay();

        const newEmp = {
            id: this._nextId++,
            name: employeeData.name.trim(),
            age: employeeData.age,
            department: employeeData.department.trim(),
            salary: employeeData.salary
        };

        this._employees.set(newEmp.id, newEmp);
        return structuredClone(newEmp);
    }

    /**
     * Modifies an existing employee's salary package.
     * @param {number} id - Target employee ID.
     * @param {number} amount - Dynamic monetary adjustment factor.
     * @returns {Promise<Employee>} Updated copy of modified employee record.
     */
    async updateEmployeeSalary(id, amount) {
        this._validatePositiveNumber(id, 'id');
        if (typeof amount !== 'number' || isNaN(amount)) {
            throw new TypeError('Adjustment amount value must be a valid number.');
        }

        await this._simulateNetworkDelay();

        const employee = this._employees.get(id);
        if (!employee) {
            throw new Error(`Employee with target ID ${id} was not found.`);
        }

        if (employee.salary + amount < 0) {
            throw new RangeError('Resulting target compensation values cannot drop below $0.00.');
        }

        employee.salary += amount;
        return structuredClone(employee);
    }

    /**
     * Permanently deletes an employee record index entry profile by ID.
     * @param {number} id - Target employee ID.
     * @returns {Promise<boolean>} True if structural removal execution succeeded, false otherwise.
     */
    async removeEmployeeById(id) {
        this._validatePositiveNumber(id, 'id');
        await this._simulateNetworkDelay();

        return this._employees.delete(id);
    }

    // --- ANALYTICS AND METRICS ---

    /**
     * Calculates combined total expenditure values dedicated to workforce salaries.
     * @returns {Promise<number>} Combined valuation sum total.
     */
    async getTotalSalary() {
        await this._simulateNetworkDelay();
        return this._getValuesAsArray().reduce((accum, emp) => accum + emp.salary, 0);
    }

    /**
     * Evaluates calculations across the collection to extract the structural average salary value.
     * @returns {Promise<number>} Mean average salary value.
     */
    async getAverageSalary() {
        await this._simulateNetworkDelay();
        if (this._employees.size === 0) return 0;
        
        const total = this._getValuesAsArray().reduce((accum, emp) => accum + emp.salary, 0);
        return total / this._employees.size;
    }

    /**
     * Discovers high-bracket compensation profiles.
     * @returns {Promise<Employee|null>} Deep data representation profile matching max compensation.
     */
    async getHighestPaidEmployee() {
        await this._simulateNetworkDelay();
        if (this._employees.size === 0) return null;

        const employeesArr = this._getValuesAsArray();
        const highest = employeesArr.reduce((max, e) => e.salary > max.salary ? e : max, employeesArr[0]);
        return structuredClone(highest);
    }

    /**
     * Discovers low-bracket compensation profiles.
     * @returns {Promise<Employee|null>} Deep data representation profile matching lowest compensation values.
     */
    async getLowestPaidEmployee() {
        await this._simulateNetworkDelay();
        if (this._employees.size === 0) return null;

        const employeesArr = this._getValuesAsArray();
        const lowest = employeesArr.reduce((min, e) => e.salary < min.salary ? min : e, employeesArr[0]);
        return structuredClone(lowest);
    }

    /**
     * Tallies current total headcounts localized specifically within a single target department.
     * @param {string} department - Target structural department title tag context.
     * @returns {Promise<number>} Integer total count.
     */
    async getDepartmentCount(department) {
        this._validateString(department, 'department');
        await this._simulateNetworkDelay();

        const targetDept = department.toLowerCase();
        return this._getValuesAsArray().filter(e => e.department.toLowerCase() === targetDept).length;
    }

    /**
     * Extracts full name identifiers across all known employee index fields.
     * @param {boolean} [transformToUppercase=false] - Optional switch forcing uppercase conversion output style.
     * @returns {Promise<string[]>} Array list strings representing names.
     */
    async getEmployeeNames(transformToUppercase = false) {
        await this._simulateNetworkDelay();
        return this._getValuesAsArray().map(e => transformToUppercase ? e.name.toUpperCase() : e.name);
    }

    /**
     * Groups structural employee profiles meeting tailored age constraint caps.
     * @param {number} edgeAge - Numeric boundary baseline floor parameter variable limit.
     * @returns {Promise<Employee[]>} Elements matching criteria filter evaluation profiles.
     */
    async getEmployeesOlderThan(edgeAge) {
        this._validatePositiveNumber(edgeAge, 'edgeAge');
        await this._simulateNetworkDelay();

        const matches = this._getValuesAsArray().filter(e => e.age > edgeAge);
        return structuredClone(matches);
    }

    /**
     * Filters current collection records relative to a strict salary range threshold bracket split point.
     * @param {number} limitThreshold - Baseline dividing marker parameter.
     * @param {'above'|'below'} mode - Filter logic direction pointer assignment.
     * @returns {Promise<Employee[]>} Clean analytical filtered records collection subset values.
     */
    async getEmployeesBySalaryThreshold(limitThreshold, mode = 'above') {
        this._validatePositiveNumber(limitThreshold, 'limitThreshold');
        await this._simulateNetworkDelay();

        const matches = this._getValuesAsArray().filter(e => {
            return mode === 'above' ? e.salary > limitThreshold : e.salary < limitThreshold;
        });
        return structuredClone(matches);
    }

    /**
     * Sorts employee array records safely without introducing side-effects or breaking state immutability.
     * @param {'asc'|'desc'} [direction='asc'] - Sorting order setup.
     * @returns {Promise<Employee[]>} Sorted clone array set instance.
     */
    async getEmployeesSortedBySalary(direction = 'asc') {
        await this._simulateNetworkDelay();
        
        return structuredClone(this._getValuesAsArray()).sort((a, b) => {
            return direction === 'desc' ? b.salary - a.salary : a.salary - b.salary;
        });
    }
}


