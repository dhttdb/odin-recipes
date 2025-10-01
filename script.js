document.addEventListener("DOMContentLoaded", () => {
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let message = "Welcome to my recipe book!";
  
  if (hour < 12) message = "☀️ Good morning! Ready for breakfast?";
  else if (hour < 18) message = "🍲 Good afternoon! How about a snack?";
  else message = "🌙 Good evening! Time for dessert?";
  
  greeting.textContent = message;
});