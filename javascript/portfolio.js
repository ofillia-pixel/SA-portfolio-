// copy logic
// get the email and copy element
const emailText = document.querySelector(".email-copy p");
const copyBtn = document.querySelector(".email-copy small");

// adding a click event listener to the copy
copyBtn.addEventListener("click", () => {
    // accessing the browser tools using navigate and  write the email's textContent to the clipboard
    navigator.clipboard.writeText(emailText.textContent).then(() => { // .then means after the copy suceeds do this
        // change the copy text to copied!
        copyBtn.textContent = "copied!";

        // set a timer to change the text to copy 2s after showing copied
        setTimeout(() => {
            copyBtn.textContent = "copy"
        }, 2000);
    })

})

//fetching the github API using async func
//get the github cards container
const githubContainer = document.querySelector(".github-cards")
//using async func to fetch the api
async function loadRepos() {
  try {
      const response = await fetch("https://api.github.com/users/ofillia-pixel/repos?sort=updated&per_page=3"); //await the api
      const repos = await response.json(); //await the response and turn it to json so the the broswer can read it

        githubContainer.innerHTML = ""; //clear the container then draw it on the html

      repos.forEach((repo) => {   //loop through each of the repo made public

      githubContainer.innerHTML += `
                          <div class="github-card">
                          <h4>${repo.name}</h4> 
                          <p>${repo.description}</p>
                         <div class="language"><span class="coral-lang"></span><p>${repo.language}</p> </div>
                         <a href="${repo.html_url}" class="url-link">${repo.html_url}</a>
                          </div>      
                         `
      });
  } catch {
     githubContainer.innerHTML = "<p>Couldn't load repositories</p>";
  }
}

loadRepos();

//Form Logic
//grab the form and buttion html element
const form = document.querySelector("form");
const sendBtn = document.querySelector(".send-btn");

//add a submit listener to the form
 form.addEventListener("submit", async (e) => {
    //prevemt the default sending of the email and taking the user to the form site
    e.preventDefault();
    sendBtn.textContent = "Sending..."
    try{
    //collect the data from the form by grabbing every input that has a name, all at once, ready to send.
   const data = new FormData(form);
    //send the form  data to the the form site using await
    const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json"} // it tells Formspree form site "reply to me with JSON data, don't redirect me to your thank-you page".
    })
    //if the response is sent successfully change the button text to sent and clear form input else send an error message
    if(response.ok){
        sendBtn.textContent = "Message sent";
        form.reset()
    }
   else{
    sendBtn.textContent = "Something went wrong...";
   }
    }
    catch {
        sendBtn.textContent = "Something went wrong...";
    }
    //set a timer to change it back to send message after 3s
    setTimeout(() => {
        sendBtn.textContent = "Send message";
    }, 3000)
 })

//  section animation logic
const fadeupSection = document.querySelectorAll(".fade-up");

// add an intersection obsever to watch each section, add visibility when a section is in view and unobserve means it plays once and stays.
const watcher = new IntersectionObserver((entries) => {
    // loop entries: if isIntersecting → add "show" to entry.target, then unobserve it
    entries.forEach((entry) => {
        // if each entry is visible increase opacity by add a css class name
        if (entry.isIntersecting){ //is true when it's on screen.
            entry.target.classList.add("show"); 
            watcher.unobserve(entry.target) //unobserve stops watching it, so the animation only plays once.
        }
    });
}, {threshold: 0.15}); //waits until 15% of it is visible.
 //attach the insection logic to each fadeup section
  fadeupSection.forEach((fadeup) => watcher.observe(fadeup));
