import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

export class CodePilotViewProvider implements vscode.WebviewViewProvider {

  public static readonly viewType = "codepilot.sidebar";

  private webviewView?: vscode.WebviewView;

  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveWebviewView(webviewView: vscode.WebviewView) {

    this.webviewView = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, "media")]
    };

    // Load HTML content from the media/sidebar.html file
    const htmlPath = vscode.Uri.joinPath(this.context.extensionUri, "media", "sidebar.html");
    let html = fs.readFileSync(htmlPath.fsPath, "utf8");

    // Inject a nonce for the inline script for CSP compliance
    const nonce = Date.now().toString();
    html = html.replace(
      /<script>/,
      `<script nonce="${nonce}">`
    );

    webviewView.webview.html = html;

    webviewView.webview.onDidReceiveMessage(async (msg) => {
  if (msg.command === "askPython") {
    try {
      const response = await fetch("http://127.0.0.1:5001/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: msg.prompt,
          files: msg.files  // here are your uploaded files
        }),
      });

      const data = await response.json();

      this.postMessageToWebview({
        command: "showResponse",
        response: data.response,
      });
    } catch (error) {
      this.postMessageToWebview({
        command: "showResponse",
        response: "❌ Error calling Python API: " + error,
      });
    }
  }
});
  }

  public postMessageToWebview(msg: any) {
    this.webviewView?.webview.postMessage(msg);
  }
}
