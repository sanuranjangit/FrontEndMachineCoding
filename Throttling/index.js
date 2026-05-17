/*
  Throttle function:
  Ensures a function runs at most once every "delay" ms

  Difference from debounce:
  - Debounce → waits until user stops
  - Throttle → runs at fixed intervals while user continues
*/
function throttle(func, delay) {
    let lastCall = 0; // stores last execution time
  
    return function(...args) {
      const now = new Date().getTime(); // current timestamp
  
      /*
        Check if enough time has passed
        If yes → execute function
        If no → ignore call
      */
      if (now - lastCall >= delay) {
        lastCall = now;
  
        /*
          func.apply(this, args):
          - passes arguments correctly
          - preserves 'this'
        */
        func.apply(this, args);
      }
    };
  }
  
  /*
    Function to handle scroll event
  */
  function handleScroll(e) {
    console.log("Scroll event triggered at:", new Date().toLocaleTimeString());
  }
  
  /*
    Get the scrollable element
  */
  const box = document.getElementById("box");
  
  /*
    Attach throttled scroll event
  
    Without throttle:
    - fires MANY times per second (performance issue)
  
    With throttle (1000ms):
    - runs only once per second
  */
  box.addEventListener("scroll", throttle(handleScroll, 1000));