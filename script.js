async function getProfile() {

    const username =
        document.getElementById("username").value.trim();

    const profile =
        document.getElementById("profile");

    if(username === ""){
        alert("Please enter a username");
        return;
    }

    profile.innerHTML = "<h3>Loading...</h3>";

    try {

        const response =
            await fetch(`https://api.github.com/users/${username}`);

        if(!response.ok){
            throw new Error("User Not Found");
        }

        const data = await response.json();

        const repoResponse =
            await fetch(data.repos_url);

        const repos =
            await repoResponse.json();

        let repoList = "";

        repos.forEach(repo => {

            repoList += `
                <li>
                    <a href="${repo.html_url}" target="_blank">
                        ${repo.name}
                    </a>
                </li>
            `;

        });

        profile.innerHTML = `
        
        <div class="profile-card">

            <img src="${data.avatar_url}" alt="Profile Image">

            <h2>${data.name || data.login}</h2>

            <p>${data.bio || "No Bio Available"}</p>

            <div class="stats">

                <div class="card">
                    <h3>${data.followers}</h3>
                    <p>Followers</p>
                </div>

                <div class="card">
                    <h3>${data.following}</h3>
                    <p>Following</p>
                </div>

                <div class="card">
                    <h3>${data.public_repos}</h3>
                    <p>Repositories</p>
                </div>

            </div>

            <p>
                <strong>Location:</strong>
                ${data.location || "Not Available"}
            </p>

            <p>
                <strong>Joined:</strong>
                ${new Date(data.created_at).toLocaleDateString()}
            </p>

            <a
                class="profile-link"
                href="${data.html_url}"
                target="_blank"
            >
                View GitHub Profile
            </a>

            <div class="repo-section">

                <h3>Repositories</h3>

                <ul>
                    ${repoList}
                </ul>

            </div>

        </div>

        `;

    }
    catch(error){

        profile.innerHTML = `
            <h2>User Not Found</h2>
        `;

    }
}
document.getElementById("username")
.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getProfile();
    }
});