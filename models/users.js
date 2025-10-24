class usersStorage {
    constructor() {
        this.storage = {};
        this.id = 0;
    }
    addUser({ name }) {
        const id = this.id;
        this.storage[id] = { name, id};
        this.id++;
    } 
    getUsers() {
        return Object.values(this.storage);
    }
}


module.exports = new usersStorage();
