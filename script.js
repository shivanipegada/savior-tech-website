

 // Testimonial Carousel JavaScript


let currentIndex = 0;
let clients = [
    {
        "img": "https://st2.depositphotos.com/4153545/8018/i/950/depositphotos_80180038-stock-photo-young-indian-woman.jpg",
        "name": "Jyoshna Kairoju",
        "job": "Chief Manager",
        "message": "My vision came alive effortlessly. Their blend of casual and professional approach made the process a breeze. Creativity flowed, and the results were beyond my expectations."
    },
    {
        "img": "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?cs=srgb&dl=pexels-olly-733872.jpg&fm=jpg",
        "name": "Siri",
        "job": "Chief Manager",
        "message": "I found the digital expertise I needed. Their creative-professional balance exceeded expectations. Friendly interactions, exceptional outcomes. For digital enchantment, it's got to be Embrace!"
    },
    {
        "img": "https://media.istockphoto.com/id/1987655119/photo/smiling-young-businesswoman-standing-in-the-corridor-of-an-office.jpg?s=612x612&w=0&k=20&c=5N_IVGYsXoyj-H9vEiZUCLqbmmineaemQsKt2NTXGms=",
        "name": "Priya Sharma",
        "job": "Chief Manager",
        "message": "The team translated my ideas into reality with zero friction. Polished communication, swift delivery, and a perfect mix of creativity and professionalism."
    },
    {
        "img": "https://thumbs.dreamstime.com/b/portrait-young-handsome-man-white-shirt-outdoor-portrait-young-handsome-man-white-shirt-outdoor-nice-appearance-131934608.jpg",
        "name": "Vasu",
        "job": "Chief Manager",
        "message": "Exactly the digital partner I was hoping for. Insightful suggestions, smooth collaboration, and results that looked and felt premium from start to finish."
    },
    {
        "img": "https://t3.ftcdn.net/jpg/01/87/83/26/360_F_187832626_Z0K54NuFDzPM10NZw6gWdRYMC763xJQM.jpg",
        "name": "Sara Iram",
        "job": "Chief Manager",
        "message": "They elevated our brand with thoughtful design and clear strategy. Friendly to work with, detail-driven, and the outcomes exceeded our expectations."
    },
    {
        "img": "https://img.freepik.com/free-photo/cheerful-indian-businessman-smiling-closeup-portrait-jobs-career-campaign_53876-129416.jpg?semt=ais_hybrid&w=740&q=80",
        "name": "Venkatesh",
        "job": "Senior Developer",
        "message": "Outstanding technical execution paired with creative vision. The team's ability to understand complex requirements and deliver elegant solutions is truly impressive."
    },
    {
        "img": "https://static.vecteezy.com/system/resources/thumbnails/038/962/461/small/ai-generated-caucasian-successful-confident-young-businesswoman-ceo-boss-bank-employee-worker-manager-with-arms-crossed-in-formal-wear-isolated-in-white-background-photo.jpg",
        "name": "Sruthi",
        "job": "Marketing Director",
        "message": "Professional, reliable, and innovative. They brought fresh perspectives to our project while maintaining the highest standards of quality and communication throughout."
    }
];

function renderCarousel() {
    const carousel = document.getElementById("carousel");
    const dotsContainer = document.getElementById("dots");
    
    // Check if elements exist
    if (!carousel || !dotsContainer) {
        console.log("Carousel elements not found");
        return;
    }
    
    carousel.innerHTML = "";
    dotsContainer.innerHTML = "";
    
    clients.forEach((client, index) => {
        // Create card
        const card = document.createElement("div");
        card.className = "card";
        if (index === 0) card.classList.add("blue"); // First one blue
        
        card.innerHTML = `
            <div class="card-header">
                <img src="${client.img}" alt="${client.name}">
                <div class="card-info">
                    <h3>${client.name}</h3>
                    <h4>${client.job}</h4>
                </div>
            </div>
            <p>${client.message}</p>
        `;
        
        carousel.appendChild(card);
        
        // Create dots
        const dot = document.createElement("span");
        dot.className = index === 0 ? "active" : "";
        dot.addEventListener("click", () => moveToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    updateCarousel();
}

function updateCarousel() {
    const carousel = document.getElementById("carousel");
    const dots = document.querySelectorAll(".dots span");
    
    if (!carousel) return;
    
    // Calculate translateX based on card width + gap
    const cardWidth = 420; // 400px card + 20px gap
    const maxTranslate = (clients.length - 1) * cardWidth;
    const translateValue = Math.min(currentIndex * cardWidth, maxTranslate);
    
    carousel.style.transform = `translateX(-${translateValue}px)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    // Update blue card
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, i) => {
        card.classList.toggle("blue", i === currentIndex);
    });
}

function moveToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

// Initialize carousel when DOM is loaded  
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for navigation
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next"); 
    
    if (prevBtn) {                                                                   
        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + clients.length) % clients.length;
            updateCarousel();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % clients.length;
            updateCarousel();
        });
    }
    
    // Initialize carousel
    renderCarousel();
    

});


//  explore our services button 

 const exploreBtn = document.getElementById('explore-services');

  // Add click event
  exploreBtn.addEventListener('click', () => {
    const servicesSection = document.getElementById('Our-services');
    servicesSection.scrollIntoView({ behavior: 'smooth' });
  });





// lets talk buttons 

function showLetsTalkForm() {
  if (document.getElementById("letsTalkFormContainer")) return;

  // Overlay container
  const formContainer = document.createElement("div");
  formContainer.id = "letsTalkFormContainer";
  formContainer.style.position = "fixed";
  formContainer.style.top = "0";
  formContainer.style.left = "0";
  formContainer.style.width = "100%";
  formContainer.style.height = "100%";
  formContainer.style.backgroundColor = "rgba(0,0,0,0.6)";
  formContainer.style.display = "flex";
  formContainer.style.justifyContent = "center";
  formContainer.style.alignItems = "center";
  formContainer.style.zIndex = "10000";

  // Form box
  const formBox = document.createElement("div");
  formBox.style.backgroundColor = "#fff";
  formBox.style.padding = "40px 30px";
  formBox.style.borderRadius = "15px";
  formBox.style.width = "90%";
  formBox.style.maxWidth = "500px";
  formBox.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  formBox.style.position = "relative";

  // Title
  const title = document.createElement("h2");
  title.innerText = "Let's Talk";
  title.style.marginBottom = "25px";
  title.style.fontSize = "28px";
  title.style.fontWeight = "600";
  title.style.textAlign = "center";
  formBox.appendChild(title);

  // Function to create input
  function createInput(type, placeholder) {
    const input = document.createElement(type === "textarea" ? "textarea" : "input");
    input.type = type !== "textarea" ? type : undefined;
    input.placeholder = placeholder;
    input.style.width = "100%";
    input.style.padding = "12px";
    input.style.marginBottom = "18px";
    input.style.borderRadius = "8px";
    input.style.border = "1px solid #ccc";
    if(type === "textarea") input.style.resize = "vertical";
    return input;
  }

  const nameInput = createInput("text", "Your Name");
  const emailInput = createInput("email", "Your Email");
  const contactInput = createInput("tel", "Contact Number");
  const companyInput = createInput("text", "Company Name");
  const messageInput = createInput("textarea", "Your Message");

  formBox.appendChild(nameInput);
  formBox.appendChild(emailInput);
  formBox.appendChild(contactInput);
  formBox.appendChild(companyInput);
  formBox.appendChild(messageInput);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.innerText = "Submit";
  submitBtn.style.backgroundColor = "black";
  submitBtn.style.color = "white";
  submitBtn.style.padding = "12px 25px";
  submitBtn.style.border = "none";
  submitBtn.style.borderRadius = "50px";
  submitBtn.style.cursor = "pointer";
  submitBtn.style.fontWeight = "500";
  submitBtn.style.fontSize = "16px";
  submitBtn.style.width = "100%";
  submitBtn.addEventListener("click", function () {
    const formData = {
      name: nameInput.value,
      email: emailInput.value,
      contact: contactInput.value,
      company: companyInput.value,
      message: messageInput.value,
      submittedAt: new Date().toISOString()
    };

    let existingData = JSON.parse(localStorage.getItem("letsTalkMessages")) || [];
    existingData.push(formData);
    localStorage.setItem("letsTalkMessages", JSON.stringify(existingData));

    alert("Form submitted successfully!");
    document.body.removeChild(formContainer);
  });

  formBox.appendChild(submitBtn);

  // Close button
  const closeBtn = document.createElement("span");
  closeBtn.innerText = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "20px";
  closeBtn.style.fontSize = "28px";
  closeBtn.style.cursor = "pointer";
  closeBtn.addEventListener("click", function () {
    document.body.removeChild(formContainer);
  });
  formBox.appendChild(closeBtn);

  // Append form to container
  formContainer.appendChild(formBox);

  // Append container to body
  document.body.appendChild(formContainer);
}

// Event listeners
document.getElementById("navbarLetsTalkBtn").addEventListener("click", showLetsTalkForm);
document.getElementById("homeLetsTalkBtn").addEventListener("click", showLetsTalkForm);






// book  a call button 

// Function to show the Book Call form
function showBookCallForm() {
  // Prevent multiple forms
  if (document.getElementById("bookCallFormContainer")) return;

  // Overlay container
  const formContainer = document.createElement("div");
  formContainer.id = "bookCallFormContainer";
  formContainer.style.position = "fixed";
  formContainer.style.top = "0";
  formContainer.style.left = "0";
  formContainer.style.width = "100%";
  formContainer.style.height = "100%";
  formContainer.style.backgroundColor = "rgba(0,0,0,0.6)";
  formContainer.style.display = "flex";
  formContainer.style.justifyContent = "center";
  formContainer.style.alignItems = "center";
  formContainer.style.zIndex = "10000";
  formContainer.style.overflowY = "auto";

  // Form box
  const formBox = document.createElement("div");
  formBox.style.backgroundColor = "#fff";
  formBox.style.padding = "40px 30px";
  formBox.style.borderRadius = "15px";
  formBox.style.width = "90%";
  formBox.style.maxWidth = "500px";
  formBox.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  formBox.style.position = "relative";

  // Form Title
  const title = document.createElement("h2");
  title.innerText = "Book a Call";
  title.style.marginBottom = "25px";
  title.style.fontSize = "28px";
  title.style.fontWeight = "600";
  title.style.textAlign = "center";
  formBox.appendChild(title);

  // Function to create inputs
  function createInput(type, placeholder) {
    const input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
    if(type !== "textarea") input.type = type;
    input.placeholder = placeholder;
    input.style.width = "100%";
    input.style.padding = "12px";
    input.style.marginBottom = "18px";
    input.style.borderRadius = "8px";
    input.style.border = "1px solid #ccc";
    if(type === "textarea") input.style.resize = "vertical";
    return input;
  }

  const nameInput = createInput("text", "Your Name");
  const emailInput = createInput("email", "Your Email");
  const phoneInput = createInput("tel", "Contact Number");
  const messageInput = createInput("textarea", "Your Message");

  formBox.appendChild(nameInput);
  formBox.appendChild(emailInput);
  formBox.appendChild(phoneInput);
  formBox.appendChild(messageInput);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.innerText = "Submit";
  submitBtn.style.backgroundColor = "black";
  submitBtn.style.color = "white";
  submitBtn.style.padding = "12px 25px";
  submitBtn.style.border = "none";
  submitBtn.style.borderRadius = "50px";
  submitBtn.style.cursor = "pointer";
  submitBtn.style.fontWeight = "500";
  submitBtn.style.fontSize = "16px";
  submitBtn.style.width = "100%";
  submitBtn.addEventListener("click", function () {
    const formData = {
      name: nameInput.value,
      email: emailInput.value,
      phone: phoneInput.value,
      message: messageInput.value,
      submittedAt: new Date().toISOString()
    };

    // Store in localStorage
    let existingData = JSON.parse(localStorage.getItem("bookCallMessages")) || [];
    existingData.push(formData);
    localStorage.setItem("bookCallMessages", JSON.stringify(existingData));

    alert("Your request has been submitted!");
    document.body.removeChild(formContainer);
  });

  formBox.appendChild(submitBtn);

  // Close button
  const closeBtn = document.createElement("span");
  closeBtn.innerText = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "20px";
  closeBtn.style.fontSize = "28px";
  closeBtn.style.cursor = "pointer";
  closeBtn.addEventListener("click", function () {
    document.body.removeChild(formContainer);
  });
  formBox.appendChild(closeBtn);

  // Append form to container
  formContainer.appendChild(formBox);
  document.body.appendChild(formContainer);
}

// Event listener for Book Call button
const bookCallBtn = document.querySelector(".book-call-button");
if(bookCallBtn) {
  bookCallBtn.addEventListener("click", showBookCallForm);
}





// container 9 lets talk button 

// Function to show How We Can Help form
function showHelpForm() {
  // Prevent multiple forms
  if (document.getElementById("helpFormContainer")) return;

  // Overlay container
  const formContainer = document.createElement("div");
  formContainer.id = "helpFormContainer";
  formContainer.style.position = "fixed";
  formContainer.style.top = "0";
  formContainer.style.left = "0";
  formContainer.style.width = "100%";
  formContainer.style.height = "100%";
  formContainer.style.backgroundColor = "rgba(0,0,0,0.6)";
  formContainer.style.display = "flex";
  formContainer.style.justifyContent = "center";
  formContainer.style.alignItems = "center";
  formContainer.style.zIndex = "10000";
  formContainer.style.overflowY = "auto";

  // Form box
  const formBox = document.createElement("div");
  formBox.style.backgroundColor = "#fff";
  formBox.style.padding = "40px 30px";
  formBox.style.borderRadius = "15px";
  formBox.style.width = "90%";
  formBox.style.maxWidth = "500px";
  formBox.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  formBox.style.position = "relative";

  // Form title
  const title = document.createElement("h2");
  title.innerText = "Let's Talk";
  title.style.marginBottom = "25px";
  title.style.fontSize = "28px";
  title.style.fontWeight = "600";
  title.style.textAlign = "center";
  formBox.appendChild(title);

  // Function to create input
  function createInput(type, placeholder) {
    const input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
    if(type !== "textarea") input.type = type;
    input.placeholder = placeholder;
    input.style.width = "100%";
    input.style.padding = "12px";
    input.style.marginBottom = "18px";
    input.style.borderRadius = "8px";
    input.style.border = "1px solid #ccc";
    if(type === "textarea") input.style.resize = "vertical";
    return input;
  }

  // Form fields
  const nameInput = createInput("text", "Your Name");
  const emailInput = createInput("email", "Your Email");
  const phoneInput = createInput("tel", "Contact Number");
  const messageInput = createInput("textarea", "Your Message");

  formBox.appendChild(nameInput);
  formBox.appendChild(emailInput);
  formBox.appendChild(phoneInput);
  formBox.appendChild(messageInput);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.innerText = "Submit";
  submitBtn.style.backgroundColor = "black";
  submitBtn.style.color = "white";
  submitBtn.style.padding = "12px 25px";
  submitBtn.style.border = "none";
  submitBtn.style.borderRadius = "50px";
  submitBtn.style.cursor = "pointer";
  submitBtn.style.fontWeight = "500";
  submitBtn.style.fontSize = "16px";
  submitBtn.style.width = "100%";
  submitBtn.addEventListener("click", function () {
    const formData = {
      name: nameInput.value,
      email: emailInput.value,
      phone: phoneInput.value,
      message: messageInput.value,
      submittedAt: new Date().toISOString()
    };

    // Save in localStorage
    let existingData = JSON.parse(localStorage.getItem("helpMessages")) || [];
    existingData.push(formData);
    localStorage.setItem("helpMessages", JSON.stringify(existingData));

    alert("Form submitted successfully!");
    document.body.removeChild(formContainer);
  });

  formBox.appendChild(submitBtn);

  // Close button
  const closeBtn = document.createElement("span");
  closeBtn.innerText = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "20px";
  closeBtn.style.fontSize = "28px";
  closeBtn.style.cursor = "pointer";
  closeBtn.addEventListener("click", function () {
    document.body.removeChild(formContainer);
  });
  formBox.appendChild(closeBtn);

  formContainer.appendChild(formBox);
  document.body.appendChild(formContainer);
}

// Select the section's button
const helpSectionBtn = document.querySelector("#how-we-can-help button");
if(helpSectionBtn) {
  helpSectionBtn.addEventListener("click", showHelpForm);
}





//   container 3 learn more info 


// Function to show more content for "Nice To Meet You"
function showMoreNiceToMeet() {
  // Prevent multiple popups
  if (document.getElementById("niceToMeetPopup")) return;

  // Overlay container
  const overlay = document.createElement("div");
  overlay.id = "niceToMeetPopup";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.backgroundColor = "rgba(0,0,0,0.6)";
  overlay.style.display = "flex";
  overlay.style.justifyContent = "center";
  overlay.style.alignItems = "center";
  overlay.style.zIndex = "10000";
  overlay.style.overflowY = "auto";

  // Content box
  const contentBox = document.createElement("div");
  contentBox.style.backgroundColor = "#fff";
  contentBox.style.padding = "40px 30px";
  contentBox.style.borderRadius = "15px";
  contentBox.style.width = "90%";
  contentBox.style.maxWidth = "600px";
  contentBox.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  contentBox.style.position = "relative";

  // Title
  const title = document.createElement("h2");
  title.innerText = "About Saviortech";
  title.style.marginBottom = "20px";
  title.style.fontSize = "28px";
  title.style.fontWeight = "600";
  title.style.textAlign = "center";
  contentBox.appendChild(title);

  // Detailed content
  const para = document.createElement("p");
  para.innerHTML = `
    Saviortech is a full–scale Digital Marketing Agency based in India. 
    We specialize in performance-driven campaigns, creative solutions, and measurable results. 
    Our team combines years of experience and innovative strategies to deliver outstanding outcomes. 
    We cover social media marketing, SEO, content marketing, email campaigns, and more. 
    With our global outreach and award-winning campaigns, we ensure your brand not only grows but thrives.
  `;
  para.style.fontSize = "16px";
  para.style.lineHeight = "1.6";
  para.style.marginBottom = "25px";
  contentBox.appendChild(para);

  // Close button
  const closeBtn = document.createElement("span");
  closeBtn.innerText = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "20px";
  closeBtn.style.fontSize = "28px";
  closeBtn.style.cursor = "pointer";
  closeBtn.addEventListener("click", function () {
    document.body.removeChild(overlay);
  });
  contentBox.appendChild(closeBtn);

  // Append contentBox to overlay
  overlay.appendChild(contentBox);

  // Append overlay to body
  document.body.appendChild(overlay);
}

// Event listener for Learn More link
const learnMoreLink = document.getElementById("learnMoreBtn");
if(learnMoreLink) {
  learnMoreLink.addEventListener("click", function(e) {
    e.preventDefault(); // Prevent default link behavior
    showMoreNiceToMeet();
  });
}




// index2.html file form js 


// Auto Price Calculation
const checkboxes = document.querySelectorAll('input[type="checkbox"][data-price]');
const totalPriceEl = document.getElementById("totalPrice");

function calculateTotal() {
  let total = 0;
  checkboxes.forEach(cb => {
    if (cb.checked) {
      total += parseInt(cb.dataset.price);
    }
  });
  totalPriceEl.textContent = "₹" + total.toLocaleString();
}

// Event Listeners
checkboxes.forEach(cb => cb.addEventListener("change", calculateTotal));

// Form Submission
document.getElementById("quoteForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! We will send your customized quote shortly.");
});



