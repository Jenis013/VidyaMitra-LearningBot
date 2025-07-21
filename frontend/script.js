// const apiUrl = "https://vidyamitra-backend.onrender.com";

// document.getElementById("question").addEventListener("keypress", function(e) {
//     if (e.key === "Enter") {
//         askBot();
//     }
// });

// async function askBot() {
//     const questionInput = document.getElementById("question");
//     const language = document.getElementById("language").value;
//     const chatWindow = document.getElementById("chat-window");

//     const question = questionInput.value.trim();
//     if (!question) return;

//     questionInput.value = "";

//     const userBox = document.createElement("div");
//     userBox.className = "chat-box user-msg";
//     userBox.textContent = question;
//     chatWindow.appendChild(userBox);
//     chatWindow.scrollTop = chatWindow.scrollHeight;

//     const loadingBox = document.createElement("div");
//     loadingBox.className = "chat-box bot-msg";
//     loadingBox.textContent = "Answer is generating...";
//     chatWindow.appendChild(loadingBox);
//     chatWindow.scrollTop = chatWindow.scrollHeight;

//     // Animate dots
//     let dotCount = 0;
//     const maxDots = 6;
//     const loadingInterval = setInterval(() => {
//         dotCount = (dotCount + 1) % (maxDots + 1);
//         loadingBox.textContent = "Answer is generating" + ".".repeat(dotCount);
//     }, 600);

//     try {
//         const res = await fetch("https://vidyamitra-backend.onrender.com/ask", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ question, language })
//         });

//         const data = await res.json();
//         clearInterval(loadingInterval); // Stop loading animation

//         // Transform loadingBox into the botBox
//         loadingBox.textContent = ""; // Clear "Answer is generating..."
//         const contentDiv = document.createElement("div");
//         contentDiv.className = "bot-content";
//         loadingBox.appendChild(contentDiv); // Add contentDiv to loadingBox

//         const responseText = data.response;
//         const parsedHtml = marked.parse(responseText); // Parse markdown to HTML
//         const tempDiv = document.createElement('div');
//         tempDiv.innerHTML = parsedHtml;

//         const nodesToDisplay = Array.from(tempDiv.childNodes);
//         let i = 0;
//         const displayDelay = 50; // Milliseconds per character for typing effect

//         function typeNextNode() {
//             if (i < nodesToDisplay.length) {
//                 const node = nodesToDisplay[i];
//                 if (node.nodeType === Node.TEXT_NODE) {
//                     // For text nodes, type character by character
//                     let charIndex = 0;
//                     const originalText = node.textContent;
//                     node.textContent = ''; // Clear text content for typing effect
//                     contentDiv.appendChild(node);

//                     const charInterval = setInterval(() => {
//                         if (charIndex < originalText.length) {
//                             node.textContent += originalText.charAt(charIndex);
//                             chatWindow.scrollTop = chatWindow.scrollHeight;
//                             charIndex++;
//                         } else {
//                             clearInterval(charInterval);
//                             i++;
//                             typeNextNode();
//                         }
//                     }, displayDelay);
//                 } else if (node.nodeType === Node.ELEMENT_NODE) {
//                     // For element nodes (like p, ul, ol, etc.), type content character by character
//                     // This creates a typing effect for elements that contain text
//                     const textContent = node.textContent;
//                     node.textContent = ''; // Clear content to type it out
//                     contentDiv.appendChild(node.cloneNode(false)); // Append a clone without children first
//                     const appendedNode = contentDiv.lastChild;

//                     let charIndex = 0;
//                     const elementCharInterval = setInterval(() => {
//                         if (charIndex < textContent.length) {
//                             appendedNode.textContent += textContent.charAt(charIndex);
//                             chatWindow.scrollTop = chatWindow.scrollHeight;
//                             charIndex++;
//                         } else {
//                             clearInterval(elementCharInterval);
//                             i++;
//                             typeNextNode();
//                         }
//                     }, displayDelay);
//                 } else {
//                     // For other node types, just append
//                     contentDiv.appendChild(node.cloneNode(true));
//                     chatWindow.scrollTop = chatWindow.scrollHeight;
//                     i++;
//                     typeNextNode();
//                 }
//             } else {
//                 // All nodes displayed, now add copy button and video link
//                 addPostResponseElements();
//             }
//         }

//         function addPostResponseElements() {
//             const copyBtn = document.createElement("button");
//             copyBtn.innerHTML = "📋";
//             copyBtn.className = "copy-btn";

//             const copiedMessage = document.createElement("span");
//             copiedMessage.className = "copied-msg";
//             copiedMessage.textContent = "✓ Answer copied!";
//             copiedMessage.style.display = "none";

//             copyBtn.onclick = () => {
//                 navigator.clipboard.writeText(responseText).then(() => {
//                     copiedMessage.style.display = "inline";
//                     setTimeout(() => {
//                         copiedMessage.style.display = "none";
//                     }, 1500);
//                 });
//             };

//             // Add Youtube link
//             // Corrected template literal for youtubeSearchURL
//             const youtubeSearchURL = `http://youtube.com/results?search_query=${encodeURIComponent(question + ' ' + language)}`;
//             const videoLink = document.createElement("div");
//             videoLink.className = "youtube-link";
//             videoLink.innerHTML = `<p><strong>🎥 Watch related video:</strong> <a href="${youtubeSearchURL}" target="_blank">Search on YouTube</a></p>`;

//             loadingBox.appendChild(copyBtn);
//             loadingBox.appendChild(copiedMessage);
//             loadingBox.appendChild(videoLink);
//             chatWindow.scrollTop = chatWindow.scrollHeight;
//         }

//         typeNextNode(); // Start typing animation

//     } catch (error) {
//         console.error(error);
//         clearInterval(loadingInterval); // Ensure animation stops on error
//         loadingBox.textContent = "⚠️ Error generating response. Please try again.";
//     }
// }

// function resetChat() {
//     const chatWindow = document.getElementById("chat-window");
//     chatWindow.innerHTML = "";
// }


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

    // Disable only the send button immediately
    toggleInputControls(false);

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
        clearInterval(loadingInterval); // Stop loading animation

        // Transform loadingBox into the botBox
        loadingBox.textContent = ""; // Clear "Answer is generating..."
        const contentDiv = document.createElement("div");
        contentDiv.className = "bot-content";
        loadingBox.appendChild(contentDiv); // Add contentDiv to loadingBox

        const responseText = data.response;
        const parsedHtml = marked.parse(responseText); // Parse markdown to HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = parsedHtml;

        const nodesToDisplay = Array.from(tempDiv.childNodes);
        let i = 0;
        const displayDelay = 50; // Milliseconds per character for typing effect

        function typeNextNode() {
            if (i < nodesToDisplay.length) {
                const node = nodesToDisplay[i];
                if (node.nodeType === Node.TEXT_NODE) {
                    // For text nodes, type character by character
                    let charIndex = 0;
                    const originalText = node.textContent;
                    node.textContent = ''; // Clear text content for typing effect
                    contentDiv.appendChild(node);

                    const charInterval = setInterval(() => {
                        if (charIndex < originalText.length) {
                            node.textContent += originalText.charAt(charIndex);
                            chatWindow.scrollTop = chatWindow.scrollHeight;
                            charIndex++;
                        } else {
                            clearInterval(charInterval);
                            i++;
                            typeNextNode();
                        }
                    }, displayDelay);
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    // For element nodes (like p, ul, ol, etc.), type content character by character
                    // This creates a typing effect for elements that contain text
                    const textContent = node.textContent;
                    node.textContent = ''; // Clear content to type it out
                    contentDiv.appendChild(node.cloneNode(false)); // Append a clone without children first
                    const appendedNode = contentDiv.lastChild;

                    let charIndex = 0;
                    const elementCharInterval = setInterval(() => {
                        if (charIndex < textContent.length) {
                            appendedNode.textContent += textContent.charAt(charIndex);
                            chatWindow.scrollTop = chatWindow.scrollHeight;
                            charIndex++;
                        } else {
                            clearInterval(elementCharInterval);
                            i++;
                            typeNextNode();
                        }
                    }, displayDelay);
                } else {
                    // For other node types, just append
                    contentDiv.appendChild(node.cloneNode(true));
                    chatWindow.scrollTop = chatWindow.scrollHeight;
                    i++;
                    typeNextNode();
                }
            } else {
                // All nodes displayed, now add copy button and video link
                addPostResponseElements();
            }
        }

        function addPostResponseElements() {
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

            // Add Youtube link
            const youtubeSearchURL = `http://youtube.com/results?search_query=${encodeURIComponent(question + ' ' + language)}`;
            const videoLink = document.createElement("div");
            videoLink.className = "youtube-link";
            videoLink.innerHTML = `<p><strong>🎥 Watch related video:</strong> <a href="${youtubeSearchURL}" target="_blank">Search on YouTube</a></p>`;

            loadingBox.appendChild(copyBtn);
            loadingBox.appendChild(copiedMessage);
            loadingBox.appendChild(videoLink);
            chatWindow.scrollTop = chatWindow.scrollHeight;

            // Re-enable input controls after response is fully displayed
            toggleInputControls(true);
        }

        typeNextNode(); // Start typing animation

    } catch (error) {
        console.error(error);
        clearInterval(loadingInterval); // Ensure animation stops on error
        loadingBox.textContent = "⚠️ Error generating response. Please try again.";
        // Re-enable input controls on error
        toggleInputControls(true);
    }
}

// Helper function to enable/disable the send button (input remains active)
function toggleInputControls(enable) {
    // const questionInput = document.getElementById("question"); // No longer disabling input field
    const sendButton = document.querySelector(".input-area button");
    // if (questionInput) { // Removed this block to keep input active
    //     questionInput.disabled = !enable;
    // }
    if (sendButton) {
        sendButton.disabled = !enable;
        sendButton.style.opacity = 0.3;
    }
}

function resetChat() {
    const chatWindow = document.getElementById("chat-window");
    chatWindow.innerHTML = "";
    // Ensure controls are enabled when chat is reset
    toggleInputControls(true);
}
