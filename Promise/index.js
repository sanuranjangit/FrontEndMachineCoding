const allBtn = document.getElementById("all-btn");
const allSettledBtn = document.getElementById("all-settled-btn");
const raceBtn = document.getElementById("race-btn");
const anyBtn = document.getElementById("any-btn");
const output = document.getElementById("output");

const JSONPLACEHOLDER_URL = "https://jsonplaceholder.typicode.com/posts/1";
const CAT_FACT_URL = "https://catfact.ninja/fact";

const buttons = [allBtn, allSettledBtn, raceBtn, anyBtn];

function fetchJson() {
  return fetch(JSONPLACEHOLDER_URL).then((response) => {
    if (!response.ok) throw new Error(`JSONPlaceholder: HTTP ${response.status}`);
    return response.json();
  });
}

function fetchCatFact() {
  return fetch(CAT_FACT_URL).then((response) => {
    if (!response.ok) throw new Error(`Cat Fact: HTTP ${response.status}`);
    return response.json();
  });
}

function getRequests() {
  return [fetchJson(), fetchCatFact()];
}

function showResult(title, data) {
  output.textContent = `${title}\n\n${JSON.stringify(data, null, 2)}`;
}

function setLoading(isLoading) {
  buttons.forEach((btn) => {
    btn.disabled = isLoading;
  });
}

async function runAll() {
  setLoading(true);
  output.textContent = "Running Promise.all...";

  try {
    const [post, fact] = await Promise.all(getRequests());
    console.log("Promise.all", { post, fact });
    showResult("Promise.all — waits for all; fails if any fails", { post, fact });
  } catch (error) {
    console.error("Promise.all rejected", error);
    showResult("Promise.all — rejected", { error: error.message });
  } finally {
    setLoading(false);
  }
}

async function runAllSettled() {
  setLoading(true);
  output.textContent = "Running Promise.allSettled...";

  const results = await Promise.allSettled(getRequests());
  const data = {
    post: results[0],
    catFact: results[1],
  };

  console.log("Promise.allSettled", data);
  showResult(
    "Promise.allSettled — waits for all; never rejects the aggregate",
    data
  );
  setLoading(false);
}

async function runRace() {
  setLoading(true);
  output.textContent = "Running Promise.race...";

  try {
    const winner = await Promise.race(getRequests());
    console.log("Promise.race", winner);
    showResult("Promise.race — first settled promise wins", winner);
  } catch (error) {
    console.error("Promise.race rejected", error);
    showResult("Promise.race — rejected", { error: error.message });
  } finally {
    setLoading(false);
  }
}

async function runAny() {
  setLoading(true);
  output.textContent = "Running Promise.any...";

  try {
    const firstFulfilled = await Promise.any(getRequests());
    console.log("Promise.any", firstFulfilled);
    showResult("Promise.any — first fulfilled promise wins", firstFulfilled);
  } catch (error) {
    console.error("Promise.any rejected", error);
    showResult("Promise.any — rejected (all failed)", {
      error: error.message,
      errors: error.errors?.map((e) => e.message),
    });
  } finally {
    setLoading(false);
  }
}

allBtn.addEventListener("click", runAll);
allSettledBtn.addEventListener("click", runAllSettled);
raceBtn.addEventListener("click", runRace);
anyBtn.addEventListener("click", runAny);
