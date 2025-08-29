// Efek tombol muncul dengan animasi
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  if (btn) {
    btn.style.opacity = "0";
    btn.style.transform = "scale(0.8)";
    setTimeout(() => {
      btn.style.transition = "all 0.6s ease";
      btn.style.opacity = "1";
      btn.style.transform = "scale(1)";
    }, 800);
  }
});

    document.addEventListener('DOMContentLoaded', function() {
      const editingSkill = document.getElementById('editing-skill');
      const networkingSkill = document.getElementById('networking-skill');
      const videoContainer = document.getElementById('video-container');
      const imageContainer = document.getElementById('image-container');
      const portfolioPlaceholder = document.getElementById('portfolio-placeholder');
      const editingVideo = document.getElementById('editing-video');
      
      // Hide
      videoContainer.style.display = 'none';
      imageContainer.style.display = 'none';
      
      // click event
      editingSkill.addEventListener('click', function() {
        // Remove active class 
        networkingSkill.classList.remove('skill-active');
        
        // Toggle active class editing
        this.classList.toggle('skill-active');
        
        if (this.classList.contains('skill-active')) {
          // Show video, hide image and placeholder
          portfolioPlaceholder.style.display = 'none';
          imageContainer.style.display = 'none';
          videoContainer.style.display = 'block';
          
          // Load and play video
          editingVideo.load();
          editingVideo.play();
        } else {
          // Hide video, show placeholder
          videoContainer.style.display = 'none';
          portfolioPlaceholder.style.display = 'flex';
          
          // Pause video
          editingVideo.pause();
        }
      });
      
      // Networking skill click handler
      networkingSkill.addEventListener('click', function() {
        // Remove active class from editing skill
        editingSkill.classList.remove('skill-active');
        
        // Toggle active class for networking
        this.classList.toggle('skill-active');
        
        if (this.classList.contains('skill-active')) {
          // Show image, hide video and placeholder
          portfolioPlaceholder.style.display = 'none';
          videoContainer.style.display = 'none';
          imageContainer.style.display = 'block';
        } else {
          // Hide image, show placeholder
          imageContainer.style.display = 'none';
          portfolioPlaceholder.style.display = 'flex';
        }
      });
    });

    // Function to collect form data and redirect to WhatsApp
    function sendToWhatsApp() {
      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const message = document.getElementById('message').value;
      
      // Validate required fields
      if (!name || !message) {
        alert('Nama dan pesan harus diisi!');
        return;
      }
      
     // Create the WhatsApp message
      let whatsappMessage = `Halo Rizky,\n\nSaya ${name} ingin menghubungi Anda.\n\n`;
      
      // Add optional fields if provided
      if (email) whatsappMessage += `Email: ${email}\n`;
      if (phone) whatsappMessage += `Telepon: ${phone}\n`;
      
      whatsappMessage += `\n*Pesan:*\n${message}`;
      
      // Encode the message for URL
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappNumber = '+6281276059307';
      
      // Redirect to WhatsApp
      window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    }