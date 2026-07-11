// async-practice.js
// Your first script on the road to automation. Run it with:  node async-practice.js
// Goal: get comfortable with functions, arrays, and async/await — the concepts
// you'll use in almost every Playwright test.

// -----------------------------------------------------------------------------
// 1. A normal (synchronous) function
// -----------------------------------------------------------------------------
function greet(name) {
  return `Hello, ${name}!`; // template literal — note the backticks, not quotes
}

console.log(greet("automation engineer"));

// -----------------------------------------------------------------------------
// 2. Arrays and array methods (map / filter) — you'll use these constantly
// -----------------------------------------------------------------------------
const testResults = [
  { name: "login test", passed: true },
  { name: "checkout test", passed: false },
  { name: "search test", passed: true },
];

// filter: keep only the ones that failed
const failed = testResults.filter((t) => t.passed === false);

// map: transform each item into just its name
const failedNames = failed.map((t) => t.name);

console.log("Failed tests:", failedNames); // -> [ 'checkout test' ]

// -----------------------------------------------------------------------------
// 3. A Promise — a value that arrives LATER (like a network call or a page load)
// -----------------------------------------------------------------------------
// This simulates something that takes time, the way a real browser action does.
function fakeApiCall(shouldSucceed) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ status: 200, body: "OK" });
      } else {
        reject(new Error("Request failed"));
      }
    }, 800); // pretend it takes 800ms
  });
}

// -----------------------------------------------------------------------------
// 4. async / await — the MOST IMPORTANT concept for Playwright
// -----------------------------------------------------------------------------
// `await` pauses until the Promise resolves. This is why nearly every Playwright
// line starts with `await` — it waits for the browser to finish the action.
async function main() {
  console.log("\nCalling the fake API...");

  try {
    const response = await fakeApiCall(true); // wait for it to finish
    console.log("Success! Status:", response.status);
  } catch (error) {
    console.log("Caught an error:", error.message);
  }

  // ---------------------------------------------------------------------------
  // YOUR TURN — small exercises. Uncomment/complete these and re-run the script.
  // ---------------------------------------------------------------------------

  // EXERCISE 1: Call fakeApiCall(false) below and confirm the catch block runs.
  console.log("\nCalling fakeApiCall(false)...");
  try {
    const failResponse = await fakeApiCall(false);
    console.log("This should never print:", failResponse);
  } catch (error) {
    console.log("Caught an error (as expected):", error.message);
  }



  // EXERCISE 2: From testResults above, create an array of the names of tests
  // that PASSED, and console.log it. (Hint: filter then map.)
  const passedNames = testResults
    .filter((test) => test.passed)   // keeps: { login test }, { search test }
    .map((test) => test.name);       // turns each into just the name string

  console.log("Passed tests:", passedNames);

  // EXERCISE 3: Write your own async function called `wait(ms)` that returns a
  // Promise which resolves after `ms` milliseconds, then `await wait(500)` here
  // and log "done waiting".
  function wait(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);   // call resolve() after ms milliseconds
    });
  }
}

// Kick everything off.
main();

// -----------------------------------------------------------------------------
// BONUS (optional): a REAL async network call.
// Node 18+ has fetch built in. Uncomment to hit a public test API.
// This ties directly to your API-testing background.
// -----------------------------------------------------------------------------
// async function realCall() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//   const data = await res.json();
//   console.log("\nReal API response:", data);
// }
// realCall();
