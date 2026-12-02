let testCaseCount = 0;

class TestCase {
    #status = "not run";
    constructor(name) {
        this.name = name;
        testCaseCount++;
    }
    run(pass) {
       this.#status = pass ? "PASSED" : "FAILED";
    }
    getStatus() { return this.#status; }
    static getCount() { return testCaseCount; }
    static setCount(v) {
        testCaseCount = v;
    }
}
const tc = new TestCase("login");
tc.run(true);
console.log(tc.getStatus());
new TestCase("login");
new TestCase("login");
new TestCase("login");
console.log(TestCase.getCount())