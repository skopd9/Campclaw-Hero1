document.querySelector(".signup")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("agent-id");
  const handle = input?.value?.trim();
  if (handle) {
    alert(`Thanks, @${handle} — invite flow goes here.`);
  } else {
    alert("Drop a handle so we know who to ping.");
  }
});
