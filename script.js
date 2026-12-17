// home page button
//javascript for my personal website
//select the button and message paragraph
const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
//check the button existance
if (welcomeButton) {
  welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "Thank you for visiting my personal website!";
  });
}
//contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    //prevent the form frm refreshing the page
    event.preventDefault();
    //get the value neterd by the user
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    //select the paragraph for dispalying messgae
    const formMessage =document.getElementById("formMessage");

    //check whether all field are filled
    if (name ==="" || email ==="" || message ===""){
        formMessage.textContent =
        "Please fill in all fields.";

        formMessage.style.color = "red";
    }

    //check whether the email contain @ and a dot
    else if(!email.includes("@") || !email.includes(".")) {
        formMessage.textContent =
        "Please enter a valid email address.";
        formMessage.style.color ="red";

    } 
    //if everything is correct
    else{
        formMessage.textContent =
        "Thank you, " + name + "! Your message has been submitted successfully.";

        formMessage.style.color = "white";

        //clear the form fields
        contactForm.reset();
    }
  });
}
