const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", fetchUser);

async function fetchUser() {
  const username = document.getElementById("username").value.trim();
  const profileDiv = document.getElementById("profile");
  const errorDiv = document.getElementById("error");

  if (!username) {
    errorDiv.textContent = "Please enter a username.";
    profileDiv.style.display = "none";
    return;
  }

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    profileDiv.innerHTML = `
      <img src="${data.avatar_url}" alt="Avatar">
      <h2>${data.name || "No Name"}</h2>
      <p><strong>Username:</strong> ${data.login}</p>
      <p><strong>Bio:</strong> ${data.bio || "No bio available"}</p>
      <p><strong>Repos:</strong> ${data.public_repos}</p>
      <p><strong>Followers:</strong> ${data.followers}</p>
      <p><strong>Following:</strong> ${data.following}</p>
      <p><a href="${data.html_url}" target="_blank">View Profile</a></p>
    `;

    profileDiv.style.display = "block";
    errorDiv.textContent = "";

  } catch (error) {
    profileDiv.style.display = "none";
    errorDiv.textContent = error.message;
  }
}
