// Get reference to the input field where user types
const searchInput = document.getElementById("search-input");

// Get reference to the container where results will be shown
const searchResults = document.getElementById("search-results");

// Sample data (acts like a small database)
const data = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "John Smith" },
  { id: 4, name: "Jane Smith" },
  { id: 5, name: "John Doe" },
  { id: 6, name: "Jane Doe" },
  { id: 7, name: "John Smith" },
  { id: 8, name: "Jane Smith" },
];

/*
  Debounce function:
  Purpose: Delay execution of a function until user stops triggering it

  Example: User types "John"
  Without debounce → function runs 4 times (J, Jo, Joh, John)
  With debounce → runs only once after user stops typing
*/
function debounce(func, delay) {
  let timeout; // stores the timer ID across function calls (closure)

  // This returned function is what actually gets attached to the event listener
  return function(...args) {
    // ...args collects ALL arguments passed (in our case: [event])

    // Clear previous timer if user types again before delay finishes
    clearTimeout(timeout);

    // Set a new timer
    timeout = setTimeout(() => {
      /*
        func.apply(this, args):

        1. Calls the original function (func)
        2. Passes arguments correctly (args array → individual arguments)
        3. Preserves 'this' context

        Equivalent modern alternative:
        func(...args)
      */
      func.apply(this, args);
    }, delay);
  };
}

/*
  This function runs when user types (after debounce delay)
*/
function onSearchInput(e) {
  // e = event object
  // e.target = input element
  // e.target.value = text typed by user
  console.log(e.target.value);

  // Filter data based on search input (case-insensitive)
  const results = data.filter(item =>
    item.name
      .toLowerCase() // convert data to lowercase
      .includes(e.target.value.toLowerCase()) // check if input exists in name
  );

  /*
    Convert results into HTML:
    1. map → convert each item into <li>
    2. join → combine into single string
  */
  searchResults.innerHTML = results
    .map(item => `<li>${item.name}</li>`)
    .join("");
}

/*
  Add event listener to input field

  "input" event fires every time user types

  debounce(onSearchInput, 1000):
  - Wraps the function
  - Ensures it runs only after 1000ms pause
*/
searchInput.addEventListener(
  "input",
  debounce(onSearchInput, 1000)
);