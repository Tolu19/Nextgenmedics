// //
// //
// // let i = 0
// // do {
// //     i += 1
// //     console.log(i);

// // } while (i < 5);

// // }

// // obj = {
// //     name: "Tolu",
// //     age: 10
// // };
// // console.log(obj.name);
// // for (const key in object) {
// //     if (!Object.hasOwn(object, key)) continue;

// //     const element = object[key];

// // }
// // function myName(age) {
// //   let name = "Tolu"
// //     return `${name} ${age}`;
// // }
// // console.log(myName(15));

// //
// // 
// // function multiply(multiplier, ...theArgs) {
// //    return theArgs.map((x) => multiplier *x);
// // }
// //  console.log (multiply(2, 1, 2, 3));
// // for (let i = 2; i <= 20; i += 2) {
// //   console.log(i);
// // }
// // function greetUser(name) {
// //   return `Hello, ${name}!`;
// // }

// // console.log(greetUser("Tolu"));
// // console.log(greetUser("Sarah"));
// // console.log(greetUser("Emeka"));
// // console.log(greetUser("Fatima"));
// // console.log(greetUser("James"));
// // const fruit = ["apple", "banana"];
// // fruit.push("orange")
// // console.log(fruit);
// const fruits = ["apple", "banana", "orange"]
// // for (const fruit of fruits) {
// //     console.log(fruit);
    
// // for (let i = 0; i < fruits.length; i++) {
// //   console.log(fruits[i]);
// // }
// // 
// let form = document.getElementById("form");
// let formElements = form.elements;
// let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const firstname = formElements.fname.value.trim();
//   const lastname = formElements.lname.value.trim();
//   const email = formElements.email.value.trim();
//   const phone = formElements.phonenumber.value.trim();
//   const date = formElements.date.value.trim();
//   const reason = formElements.reason.value.trim();


  
//   if (!firstname || !lastname || !email || !phone || !date || !reason) {
//     alert("please fill in all the fields.");
//     return;
//   }


//   if (!regex.test(email)) {
//     alert("please fill in a valid email address!");
//     return;
//   }

  
//   alert("welldone, you are in!");
//   form.reset();
// });

// // Swal.fire({
// //         icon: "error",
// //         title: "Oops...",
// //         text: "Please fill in a valid email address",
// //         confirmButtonText: "Ok",
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName
  ("testimonial");
  //slides =test1, test2, test 3, test4, test5
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 5000); //Change image every 5 seconds
}
window.addEventListener("scroll", () => {
  document
  .querySelector("header")
  .classList.toggle("window-scroll", window.scrollY > 0)
}) 
// Show/hide button on scroll
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none"
  }
};
// Scroll to top when button clicked
scrollTopBtn.addEventListener("click", function (){
  document.body.scrollTop = 0; 
  // for safari
  document.documentElement.scrollTop = 0
  // for firefox, chrome, IE, Opera
});
// form functionality
let form = document.getElementById("form");
let formElements = form.elements;
let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const firstname = formElements.fname.value.trim();
  const lastname = formElements.lname.value.trim();
  const email = formElements.email.value.trim();
  const phone = formElements.phonenumber.value.trim();
  const date = formElements.date.value.trim();
  const reason = formElements.reason.value.trim();
if 
 (!firstname || !lastname || !email || !phone || !date || !reason) 
{
  Swal.fire(
    {
      icon: "error",
      title: "Oops...",
      text: "Please fill in all fields to ensure your appointment gets booked",
      confirmButtonText: "Ok"
    }
  );
return;
}
if (regex.test(email)) {
  // if validation passes:
  Swal.fire({
    icon: "success",
    title: "Appointment Booked!",
    html: `Thanks for booking an appointment with us, ${firstname} ${lastName}.<br><br>We'll reach out to you soon!`,
    confirmButtonText: "OK"
  });
  form.reset();
} else {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Please fill in a valid email address!",
    confirmButtonText: "OK",
  })
  return;
}
});
// Mobile header
const menu = document.getElementById("menu");

// open
let openBtn = document.getElementById("openBtn");
openBtn.addEventListener("click", () => {
  menu.classList.add("active");
});
// close
let closeBtn = document.getElementById("closeBtn");
closeBtn.addEventListener("click", () => {
  menu.classList.remove("active");
});
// Close mobile nav after pressing a link
// Define media query in javascript
const mediaQuery = window.matchMedia("(max-width:900px)");
// Function to run when query matches
function handleMediaQuery(e) {
  if (e.matches) {
    const links = document.querySelectorAll("#menu a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
    menu.addEventListener("click", () => {
     menu.classList.remove("active"); 
    });
  }
}
// Initial check
handleMediaQuery(mediaQuery);
// Listen for changes
mediaQuery.addEventListener("change", handleMediaQuery);
// conditional statements