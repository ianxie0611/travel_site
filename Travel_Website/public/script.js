document.getElementById("btn").onclick = async function () {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  const response = await fetch(`/api/route?from=${from}&to=${to}`);
  const data = await response.json();

  if (!from || !to) {
  alert("Enter both cities");
  return;
  }

  document.getElementById("output").textContent = data.message;
};