const apiUrl = "https://vidyamitra-backend.onrender.com";

document.getElementById("question").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        askBot();
    }
});

async function askBot() {
    const questionInput = document.getElementById("question");
    const language = document.getElementById("language").value;
    const chatWindow = document.getElementById("chat-window");

    const question = questionInput.value.trim();
    if (!question) return;

    questionInput.value = "";

    const userBox = document.createElement("div");
    userBox.className = "chat-box user-msg";
    userBox.textContent = question;
    chatWindow.appendChild(userBox);
    chatWindow.scrollTop = chatWindow.scrollHeight;

    const loadingBox = document.createElement("div");
    loadingBox.className = "chat-box bot-msg";
    loadingBox.textContent = "Answer is generating...";
    chatWindow.appendChild(loadingBox);
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // Animate dots
    let dotCount = 0;
    const maxDots = 6;
    const loadingInterval = setInterval(() => {
        dotCount = (dotCount + 1) % (maxDots + 1);
        loadingBox.textContent = "Answer is generating" + ".".repeat(dotCount);
    }, 600);

    try {
        const res = await fetch("https://vidyamitra-backend.onrender.com/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question, language })
        });

        const data = await res.json();

        const botBox = document.createElement("div");
        botBox.className = "chat-box bot-msg";

        const responseText = data.response;
        const contentDiv = document.createElement("div");
        contentDiv.className = "bot-content";
        contentDiv.innerHTML = marked.parse(responseText); // ✅ Markdown rendered

        const copyBtn = document.createElement("button");
        copyBtn.innerHTML = "📋";
        copyBtn.className = "copy-btn";

        const copiedMessage = document.createElement("span");
        copiedMessage.className = "copied-msg";
        copiedMessage.textContent = "✓ Answer copied!";
        copiedMessage.style.display = "none";

        copyBtn.onclick = () => {
            navigator.clipboard.writeText(responseText).then(() => {
                copiedMessage.style.display = "inline";
                setTimeout(() => {
                    copiedMessage.style.display = "none";
                }, 1500);
            });
        };

        // Add YouTube search link
        const youtubeSearchURL = `https://www.youtube.com/results?search_query=${encodeURIComponent(question + ' ' + language)}`;
        const videoLink = document.createElement("div");
        videoLink.className = "youtube-link";
        videoLink.innerHTML = `<p><strong>🎥 Watch related video:</strong> <a href="${youtubeSearchURL}" target="_blank">Search on YouTube</a></p>`;

        botBox.appendChild(contentDiv);
        botBox.appendChild(copyBtn);
        botBox.appendChild(copiedMessage);
        botBox.appendChild(videoLink);

        loadingBox.replaceWith(botBox);
        chatWindow.scrollTop = chatWindow.scrollHeight;

    } catch (error) {
        console.error(error);
        loadingBox.textContent = "⚠️ Error generating response. Please try again.";
    }
}

function resetChat() {
    const chatWindow = document.getElementById("chat-window");
    chatWindow.innerHTML = "";
}
