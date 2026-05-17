const fetchBtn = document.getElementById("fetch-btn");
const cancelBtn = document.getElementById("cancel-btn");
const output = document.getElementById("output");
const API_URL = "https://jsonplaceholder.typicode.com/posts";

let abortController = null;

function setLoading(isLoading) {
  fetchBtn.disabled = isLoading;
  cancelBtn.disabled = !isLoading;
}

async function fetchPosts() {
  abortController?.abort();

  abortController = new AbortController();
  const { signal } = abortController;

  output.textContent = "Loading...";
  setLoading(true);

  try {
    const response = await fetch(API_URL, { signal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    output.textContent = `Loaded ${data.length} posts. First post:\n${JSON.stringify(data[0], null, 2)}`;
  } catch (error) {
    if (error.name === "AbortError") {
      output.textContent = "Request aborted.";
      console.log("Fetch aborted");
      return;
    }

    console.error(error);
    output.textContent = `Error: ${error.message}`;
  } finally {
    setLoading(false);
    abortController = null;
  }
}

function cancelFetch() {
  abortController?.abort();
}

fetchBtn.addEventListener("click", fetchPosts);
cancelBtn.addEventListener("click", cancelFetch);
