// فتح وإغلاق القائمة على الموبايل
document.getElementById("menu-toggle").addEventListener("click", function() {
  document.getElementById("nav-links").classList.toggle("active");
});




document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = `rotateX(0) rotateY(0)`;
  });
});





const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    
    const category = btn.getAttribute('data-category');
    
    projectCards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});







  function sendMessage() {
    const input = document.getElementById('user-input');
    const msg = input.value.trim();
    if (!msg) return;

    const chatBox = document.getElementById('chat-messages');

    // Show user message
    const userMsg = document.createElement('div');
    userMsg.textContent = msg;
    userMsg.style.textAlign = 'right';
    chatBox.appendChild(userMsg);

    // Clear input
    input.value = '';

    // Simulate bot reply
    setTimeout(() => {
      const botReply = document.createElement('div');
      botReply.className = 'bot-message';

      // Simple responses
      if (msg.toLowerCase().includes('hello')) {
        botReply.textContent = "Hi there! I'm here to help you learn more about Mohamed. 👨‍💻";
      } else if (msg.toLowerCase().includes('services')) {
        botReply.textContent = "Mohamed offers web design, development, and UI/UX services.";
      } else if (msg.toLowerCase().includes('contact')) {
        botReply.textContent = "You can contact Mohamed via the form at the bottom or by email.";
      }else if (msg.toLowerCase().includes('skills')) {
  botReply.textContent = "HTML / CSS / JAVA SCRIPT / REACT / THREE.JS / UI DESIGN";
}
      else {
        botReply.textContent = "I'm still learning! 😊 Try asking about services or contact.";
      }

      chatBox.appendChild(botReply);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 600);
  }
