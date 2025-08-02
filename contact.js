function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("no").value.trim();
  const address = document.getElementById("address").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !contact || !address || !subject || !message) {
    alert("⚠️ Please fill in all the fields.");
    return false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("❌ Please enter a valid email address.");
    return false;
  }

  // Mobile number validation
  const phonePattern = /^\d{10}$/;
  if (!contact.match(phonePattern)) {
    alert("📱 Please enter a valid 10-digit mobile number.");
    return false;
  }

  alert("✅ Save Message Successfully!");
  return true;
}
