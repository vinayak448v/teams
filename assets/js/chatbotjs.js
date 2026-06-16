// --- CONFIGURATION ---
  const OWNER_WHATSAPP_NUMBER = "919995157712"; // REPLACE WITH OWNER NUMBER
  // ---------------------

  let step = 0;
  let userData = {
    name: "",
    email: "",
    phone: "",
    serviceInterest: ""
  };

  const chatBody = document.getElementById('chatBody');
  const chatWindow = document.getElementById('chatWindow');
  const userInput = document.getElementById('userInput');

  function toggleChat() {
    if (chatWindow.style.display === 'flex') {
      chatWindow.style.display = 'none';
    } else {
      chatWindow.style.display = 'flex';
      if (chatBody.innerHTML.trim() === "") {
        initChat();
      }
    }
  }

  function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender === 'bot' ? 'bot-message' : 'user-message');
    div.innerHTML = text; 
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function initChat() {
    appendMessage("Hello! 👋 Welcome to Open Arms.", 'bot');
    setTimeout(() => {
      appendMessage("I can help connect you with our team. First, what is your <b>Name</b>?", 'bot');
    }, 600);
    step = 1;
  }

  function handleEnter(e) {
    if (e.key === 'Enter') processInput();
  }

  // --- VALIDATION FUNCTIONS ---
  function isValidPhone(phone) {
    // Allows numbers, spaces, +, and dashes. Must be at least 10 characters.
    const phoneRegex = /^[+\d\s-]{10,}$/; 
    return phoneRegex.test(phone);
  }

  function isValidEmail(email) {
    // Basic check: must have letters, an @ symbol, and a dot
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  // ---------------------------

  function processInput(textOverride = null) {
    const text = textOverride || userInput.value.trim();
    if (!text) return;

    // Show user message
    appendMessage(text, 'user');
    userInput.value = '';

    // Logic Flow with Validation
    setTimeout(() => {
      switch(step) {
        case 1: // Name Validation
          if (text.length < 3) {
             appendMessage("Please enter a valid name.", 'bot');
             return; // Stop here, don't move to next step
          }
          userData.name = text;
          appendMessage(`Nice to meet you, ${userData.name}. What is your <b>Phone Number</b>?`, 'bot');
          step = 2;
          break;

        case 2: // Phone Validation
          if (!isValidPhone(text)) {
             appendMessage("That doesn't look like a valid phone number. Please enter at least 10 digits.", 'bot');
             return; // Stop here, ask again
          }
          userData.phone = text;
          appendMessage("Got it. And your <b>Email Address</b>?", 'bot');
          step = 3;
          break;

        case 3: // Email Validation
          if (!isValidEmail(text)) {
             appendMessage("Please enter a valid email address (e.g., name@gmail.com).", 'bot');
             return; // Stop here, ask again
          }
          userData.email = text;
          askService();
          break;

        case 4: 
          userData.serviceInterest = text;
          finishChat();
          break;
      }
    }, 500);
  }

  function askService() {
    step = 4;
    const options = `
      Select a service:
      <button class="option-btn" onclick="selectService('Psychological Assessment')">Psychological Assessment</button>
      <button class="option-btn" onclick="selectService('Behaviour Therapy')">Behaviour Therapy</button>
      <button class="option-btn" onclick="selectService('Occupational Therapy')">Occupational Therapy</button>
      <button class="option-btn" onclick="selectService('Speech & Language Therapy')">Speech & Language Therapy</button>
      <button class="option-btn" onclick="selectService('Special Education')">Special Education</button>
      <button class="option-btn" onclick="selectService('Counselling Services')">Counselling Services</button>
    `;
    appendMessage(options, 'bot');
  }

  function selectService(service) {
    userData.serviceInterest = service;
    finishChat();
  }

function finishChat() {
    // Create the message text first so we can use it in the link
    const text = `*New Inquiry via Website* %0A%0A` +
                 `👤 *Name:* ${userData.name} %0A` +
                 `📞 *Phone:* ${userData.phone} %0A` +
                 `📧 *Email:* ${userData.email} %0A` +
                 `🛠 *Service:* ${userData.serviceInterest}`;
                 
    const url = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`;

    // Show a clickable link in the chat just in case the popup is blocked
    appendMessage(`Thank you! <br><br> <a href="${url}" target="_blank" style="color:#0d6efd;font-weight:bold;text-decoration:underline;">Click here to send your details on WhatsApp</a>`, 'bot');
    
    // Also try to open it automatically
    setTimeout(() => {
      window.open(url, '_blank');
    }, 1500);
  }

  function connectToWhatsApp() {
    // 3. Construct the message using the data we collected
    // %0A creates a new line in WhatsApp
    const text = `*New Inquiry via Website* %0A%0A` +
                 `👤 *Name:* ${userData.name} %0A` +
                 `📞 *Phone:* ${userData.phone} %0A` +
                 `📧 *Email:* ${userData.email} %0A` +
                 `🛠 *Service:* ${userData.serviceInterest}`;
    
    // 4. Create the WhatsApp link with your number and the text
    const url = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${text}`;
    
    // 5. Open WhatsApp in a new tab
    window.open(url, '_blank');
  }