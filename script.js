document.getElementById("loanForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    occupation: document.getElementById("occupation").value,
    amount: document.getElementById("amount").value
  };

  const res = await fetch("/api/submitLoan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  document.getElementById("result").innerText =
    "Status: " + result.status;
});