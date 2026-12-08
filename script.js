// settings
var phone = "9779800000000";
var openHour = 10;
var closeHour = 21;

// chat
function openWhatsApp() {
  var text = "Hello The Pizza Place! I want to know about your pizzas.";
  window.open("https://wa.me/9801991617" + phone + "?text=" + encodeURIComponent(text));
}

// send
function sendMessage() {
  var name = document.getElementById("yourname").value;
  var message = document.getElementById("message").value;
  var note = document.getElementById("note");

  // check
  if (name == "" || message == "") {
    note.innerHTML = "Please write your name and message";
    note.style.color = "red";
  }
  // open
  else {
    var text = "Hello, I am " + name + ". " + message;
    window.open("https://wa.me/9801991617" + phone + "?text=" + encodeURIComponent(text));
    note.innerHTML = "Opening WhatsApp...";
    note.style.color = "green";
  }
}

// status
function showStatus() {
  var hour = new Date().getHours();
  var status = document.getElementById("status");

  if (hour >= openHour && hour < closeHour) {
    status.innerHTML = "We are open now!";
    status.style.color = "green";
  } else {
    status.innerHTML = "We are closed now. Send a message and we will reply in the morning.";
    status.style.color = "red";
  }
}

// start
showStatus();