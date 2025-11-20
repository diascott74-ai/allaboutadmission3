// ==========================
// All About Admission CMS Simulation
// ==========================

const postForm = document.getElementById("postForm");
const postContainer = document.getElementById("postContainer");

let posts = JSON.parse(localStorage.getItem("aaa_posts")) || [];
let editIndex = null; // Track which post is being edited

// Render all posts
function renderPosts() {
  if (!postContainer) return;
  postContainer.innerHTML = "";

  if (posts.length === 0) {
    postContainer.innerHTML = "<p>No posts yet. Add a new update above!</p>";
    return;
  }

  posts.forEach((post, index) => {
    const article = document.createElement("article");
    article.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <p class="date">Posted: ${post.date}</p>
      <div class="post-actions">
        <button class="edit-btn" onclick="editPost(${index})">✏️ Edit</button>
        <button class="delete-btn" onclick="deletePost(${index})">🗑️ Delete</button>
      </div>
    `;
    postContainer.appendChild(article);
  });
}

// Save posts to Local Storage
function savePosts() {
  localStorage.setItem("aaa_posts", JSON.stringify(posts));
}

// Add / Update Post
if (postForm) {
  postForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) return;

    if (editIndex === null) {
      // Add new post
      const newPost = {
        title,
        content,
        date: new Date().toLocaleDateString("en-GB"),
      };
      posts.unshift(newPost);
      alert("✅ New post published!");
    } else {
      // Update existing post
      posts[editIndex].title = title;
      posts[editIndex].content = content;
      alert("✏️ Post updated successfully!");
      editIndex = null;
      postForm.querySelector("button").textContent = "Publish Post";
    }

    savePosts();
    renderPosts();
    postForm.reset();
  });
}

// Delete a post
function deletePost(index) {
  if (confirm("Are you sure you want to delete this post?")) {
    posts.splice(index, 1);
    savePosts();
    renderPosts();
  }
}

// Edit a post
function editPost(index) {
  const post = posts[index];
  document.getElementById("title").value = post.title;
  document.getElementById("content").value = post.content;
  editIndex = index;
  postForm.querySelector("button").textContent = "Update Post";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render on load
renderPosts();

console.log("✅ Blog CMS loaded successfully!");
