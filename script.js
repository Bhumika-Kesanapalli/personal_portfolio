
  // Dark mode toggle
  document.getElementById('toggle-dark').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
  // Initialize EmailJS
 // Initialize EmailJS with your public key
emailjs.init("7wqFZDbfsoZN7UWNF"); // Replace with your actual public key

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const submitBtn = form.querySelector('button');
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  emailjs.sendForm('service_p3ajazx', 'template_2ejdmjc', this)
    .then(() => {
      status.textContent = "✅ Message sent successfully!";
      status.style.color = "green";
      form.reset();
    }, (error) => {
      status.textContent = "❌ Failed to send message.";
      status.style.color = "red";
      console.error("EmailJS Error:", error);
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    });
});
