// Real-time Clock
function updateClock() {
  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  });
  const timeStr = now.toLocaleTimeString();
  document.getElementById("realtime").textContent = `Today: ${dateStr} | Time: ${timeStr}`;
}
setInterval(updateClock, 1000);
updateClock();

// Disease to Doctor Mapping (with Specialization)
const diseaseDoctorMap = {
  "Normal Pain": "Dr. Shweta Mehata - General Physician",
  "Joint Pain": "Dr. Amir Verma - Orthopedic",
  "Regular Viral": "Dr. Anjali Sharma - General Physician",
  "Skin Infection": "Dr. Mohan Joshi - Dermatologist",
  "Fever": "Dr. Sakshi Khan - General Physician",
  "Migraine": "Dr. Rohan Patil - Neurologist",
  "Diabetes": "Dr. Rohit Rao - Diabetologist",
  "Heart Issue": "Dr. Sadhana Desai - Cardiologist",
  "Cancer": "Dr. Sachin Joshi - Oncologist"
};

const diseaseSelect = document.getElementById("disease");
const doctorSelect = document.getElementById("doctor");

diseaseSelect.addEventListener("change", function () {
  const selectedDisease = this.value;
  const doctorName = diseaseDoctorMap[selectedDisease];
  if (doctorName) {
    for (let option of doctorSelect.options) {
      if (option.value === doctorName) {
        option.selected = true;
        break;
      }
    }
  }
});

// Prevent past dates
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// Time Slot Logic
const timeSelect = document.getElementById("time");
const allSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

function updateTimeSlots() {
  const selectedDate = new Date(dateInput.value);
  const now = new Date();

  timeSelect.innerHTML = "";

  if (!dateInput.value) {
    timeSelect.innerHTML = `<option>-- Select Date First --</option>`;
    return;
  }

  const isToday = selectedDate.toDateString() === now.toDateString();
  let availableSlots = [];

  if (isToday) {
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();

    availableSlots = allSlots.filter(slot => {
      const [time, meridian] = slot.split(" ");
      let [hr, min] = time.split(":").map(Number);
      if (meridian === "PM" && hr !== 12) hr += 12;
      return hr > currentHour || (hr === currentHour && min > currentMin);
    });
  } else {
    availableSlots = allSlots;
  }

  if (availableSlots.length === 0) {
    timeSelect.innerHTML = `<option>No time slots available</option>`;
  } else {
    timeSelect.innerHTML = `<option value="">-- Select --</option>`;
    availableSlots.forEach(slot => {
      const option = document.createElement("option");
      option.value = slot;
      option.textContent = slot;
      timeSelect.appendChild(option);
    });
  }
}

dateInput.addEventListener("change", updateTimeSlots);

// Form Submission
document.getElementById("appointment-form").addEventListener("submit", function(e) {
  e.preventDefault();

  // Show success popup
  alert("✅ Appointment booked successfully!");

  // Optional: Reset form
  this.reset();
  timeSelect.innerHTML = `<option>-- Select Date First --</option>`;

  // Redirect to home page after 1.5 seconds (adjust as needed)
  setTimeout(() => {
    window.location.href = "index.html"; // Replace with your actual home page file name
  }, 1500);
});

function goToHome() {
  window.location.href = "index.html"; // Replace with your homepage filename or URL
}
