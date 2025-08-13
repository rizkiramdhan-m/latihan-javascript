class Employee {
    #workingHours = 0;

    logHours(hours) {
        this.#workingHours += hours;
        console.log(`Total jam kerja: ${this.#workingHours}`);
    }
}

class RemoteEmployee extends Employee {
    logHours(hours) {
        if (hours > 8) {
            console.log("Exceeded daily work limit");
            return;
        }
        super.logHours(hours);
    }
}


const remoteEmp = new RemoteEmployee();
remoteEmp.logHours(5);
remoteEmp.logHours(9);
