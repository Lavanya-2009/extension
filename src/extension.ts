// import * as vscode from 'vscode';
// import OpenAI from 'openai';
// import * as dotenv from 'dotenv';
// import * as path from 'path';

// export function activate(context: vscode.ExtensionContext) {

//     // Load .env from extension root
//     const envPath = path.join(context.extensionPath, '.env');
//     dotenv.config({ path: envPath });

//     const disposable = vscode.commands.registerCommand('ai-chatbot.start', () => {

//         const panel = vscode.window.createWebviewPanel(
//             'aiChat',
//             'AI Chatbot',
//             vscode.ViewColumn.One,
//             {
//                 enableScripts: true,
//                 retainContextWhenHidden: true
//             }
//         );

//         panel.webview.html = getWebviewContent();

//         panel.webview.onDidReceiveMessage(async (message) => {

//             if (message.command === 'ask') {

//                 const apiKey = process.env.GROQ_API_KEY;

//                 if (!apiKey) {
//                     panel.webview.postMessage({
//                         command: 'reply',
//                         text: "❌ GROQ_API_KEY not found in .env file."
//                     });
//                     return;
//                 }

//                 const client = new OpenAI({
//                     apiKey: apiKey,
//                     baseURL: "https://api.groq.com/openai/v1"
//                 });

//                 try {
//                     const response = await client.chat.completions.create({
//                         model: "llama-3.3-70b-versatile",
//                         messages: [
//                             { role: "user", content: message.text }
//                         ],
//                     });

//                     const reply =
//                         response.choices[0].message.content || "No response";

//                     panel.webview.postMessage({
//                         command: 'reply',
//                         text: reply
//                     });

//                 } catch (error: any) {
//                     panel.webview.postMessage({
//                         command: 'reply',
//                         text: "❌ Error: " + error.message
//                     });
//                 }
//             }
//         });
//     });

//     context.subscriptions.push(disposable);
// }

// function getWebviewContent(): string {
//     return `
//     <!DOCTYPE html>
//     <html>
//     <head>

//         <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>

//         <style>
//             body {
//                 font-family: Arial;
//                 padding: 15px;
//                 background-color: #1e1e1e;
//                 color: white;
//             }

//             #chat {
//                 height: 420px;
//                 overflow-y: auto;
//                 border: 1px solid #333;
//                 padding: 10px;
//                 margin-bottom: 10px;
//                 border-radius: 8px;
//                 background-color: #252526;
//             }

//             .user {
//                 color: #4fc3f7;
//                 margin-bottom: 10px;
//             }

//             .ai {
//                 color: #81c784;
//                 margin-bottom: 15px;
//             }

//             pre {
//                 background-color: #111;
//                 padding: 10px;
//                 border-radius: 6px;
//                 overflow-x: auto;
//             }

//             code {
//                 color: #ffcc00;
//             }

//             input {
//                 width: 75%;
//                 padding: 8px;
//                 border-radius: 4px;
//                 border: none;
//             }

//             button {
//                 padding: 8px 12px;
//                 border-radius: 4px;
//                 border: none;
//                 background-color: #007acc;
//                 color: white;
//                 cursor: pointer;
//             }

//             button:hover {
//                 background-color: #005f9e;
//             }
//         </style>
//     </head>
//     <body>

//         <h2>🤖 AI Chatbot</h2>

//         <div id="chat"></div>

//         <input id="input" placeholder="Ask something..." />
//         <button onclick="send()">Send</button>

//         <script>
//             const vscode = acquireVsCodeApi();
//             const chat = document.getElementById('chat');
//             const input = document.getElementById('input');

//             function send() {
//                 if (!input.value) return;

//                 chat.innerHTML += "<div class='user'><b>You:</b> " + input.value + "</div>";

//                 vscode.postMessage({
//                     command: 'ask',
//                     text: input.value
//                 });

//                 input.value = "";
//                 chat.scrollTop = chat.scrollHeight;
//             }

//             window.addEventListener('message', event => {

//                 const html = marked.parse(event.data.text);

//                 chat.innerHTML += "<div class='ai'><b>AI:</b>" + html + "</div>";
//                 chat.scrollTop = chat.scrollHeight;
//             });
//         </script>

//     </body>
//     </html>
//     `;
// }

// export function deactivate() {}
import * as vscode from 'vscode';
import { ChatViewProvider } from './chatView';

export function activate(context: vscode.ExtensionContext) {

    console.log("AI Chatbot Activated");

    const provider = new ChatViewProvider(context);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            "quantumAI.chatView",   // MUST match package.json
            provider
        )
    );

    context.subscriptions.push(
        vscode.commands.registerCommand("ai-chatbot.start", () => {
            vscode.commands.executeCommand("workbench.view.extension.quantum-ai");
        })
    );
}

export function deactivate() {}