interface TestResult {
    name: string;
    expectedStatus: number;
    actualStatus: number;
    duration: number;
    error?: string
}
interface TestReport {
    total: number;
    passed: number;
    failed: number;
    passRate: number;
    failedTests: string[]
}
const tests: TestResult[] = [
    {
        name: "Login",
        expectedStatus: 200,
        actualStatus: 200,
        duration: 120
    },
    {
        name: "Payment",
        expectedStatus: 200,
        actualStatus: 500,
        duration: 300,
        error: "Server error"
    },
    {
        name: "Search",
        expectedStatus: 200,
        actualStatus: 200,
        duration: 80
    }
];
function generateReport(tests: TestResult[]):TestReport {
    const total = tests.length
    const pass = tests.filter(test => test.actualStatus === test.expectedStatus).length
    const failed = total - pass
    const passRate = total > 0 ? Number(((pass * 100)/total).toFixed(2)) : 0
    const failedTests = tests.filter(test => test.actualStatus !== test.expectedStatus).map(res => res.name)
    return {
        total, passed: pass, failed, passRate,failedTests
    }
}
console.log (generateReport(tests))