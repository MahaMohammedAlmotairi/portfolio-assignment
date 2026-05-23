const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCountEl = document.getElementById("likeCount");
const dislikeCountEl = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const commentsSection = document.getElementById("commentsSection");
const message = document.getElementById("message");

let likeCount = 100;
let dislikeCount = 20;
let comments = [];

// ---------------- Cookies ----------------
function setCookie(name, value, days = 7) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
  const cookieName = name + "=";
  const decoded = decodeURIComponent(document.cookie);
  const cookieArray = decoded.split(";");

  for (let c of cookieArray) {
    c = c.trim();
    if (c.indexOf(cookieName) === 0) {
      return c.substring(cookieName.length);
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

// ---------------- UI ----------------
function updateCounts() {
  likeCountEl.textContent = likeCount;
  dislikeCountEl.textContent = dislikeCount;
}

function renderComments() {
  commentsSection.innerHTML = "";
  comments.forEach(comment => {
    const div = document.createElement("div");
    div.className = "comment";
    div.textContent = comment;
    commentsSection.appendChild(div);
  });
}

function showMessage(text) {
  message.textContent = text;
}

// ---------------- Load State ----------------
function loadState() {
  const storedLike = getCookie("lab6_likeCount");
  const storedDislike = getCookie("lab6_dislikeCount");
  const storedVote = getCookie("lab6_vote");
  const storedComments = getCookie("lab6_comments");
  const storedCommented = getCookie("lab6_commented");

  if (storedLike !== null) likeCount = parseInt(storedLike, 10);
  if (storedDislike !== null) dislikeCount = parseInt(storedDislike, 10);
  if (storedComments) comments = JSON.parse(storedComments);

  updateCounts();
  renderComments();

  if (storedVote) {
    showMessage(`You already voted: ${storedVote}`);
  }

  if (storedCommented) {
    commentInput.disabled = true;
    submitBtn.disabled = true;
  }
}

// ---------------- Vote Logic ----------------
likeBtn.addEventListener("click", () => {
  const existingVote = getCookie("lab6_vote");
  if (existingVote) {
    showMessage("You already voted. Clear to vote again.");
    return;
  }

  likeCount++;
  setCookie("lab6_vote", "Like");
  setCookie("lab6_likeCount", likeCount);
  setCookie("lab6_dislikeCount", dislikeCount);

  updateCounts();
  showMessage("You liked this.");
});

dislikeBtn.addEventListener("click", () => {
  const existingVote = getCookie("lab6_vote");
  if (existingVote) {
    showMessage("You already voted. Clear to vote again.");
    return;
  }

  dislikeCount++;
  setCookie("lab6_vote", "Dislike");
  setCookie("lab6_likeCount", likeCount);
  setCookie("lab6_dislikeCount", dislikeCount);

  updateCounts();
  showMessage("You disliked this.");
});

// ---------------- Comment Logic ----------------
submitBtn.addEventListener("click", () => {
  const existingComment = getCookie("lab6_commented");
  const text = commentInput.value.trim();

  if (existingComment) {
    showMessage("You already commented. Clear to comment again.");
    return;
  }

  if (text === "") {
    showMessage("Please write a comment first.");
    return;
  }

  comments.push(text);
  setCookie("lab6_comments", JSON.stringify(comments));
  setCookie("lab6_commented", "true");

  renderComments();
  commentInput.value = "";
  commentInput.disabled = true;
  submitBtn.disabled = true;

  showMessage("Comment submitted.");
});

// ---------------- Clear / Reset ----------------
clearBtn.addEventListener("click", () => {
  deleteCookie("lab6_vote");
  deleteCookie("lab6_commented");
  deleteCookie("lab6_comments");
  deleteCookie("lab6_likeCount");
  deleteCookie("lab6_dislikeCount");

  likeCount = 100;
  dislikeCount = 20;
  comments = [];

  commentInput.value = "";
  commentInput.disabled = false;
  submitBtn.disabled = false;

  updateCounts();
  renderComments();
  showMessage("All choices and comments have been cleared. You can vote again.");
});

// ---------------- Init ----------------
loadState();