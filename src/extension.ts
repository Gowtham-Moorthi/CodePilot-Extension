import * as vscode from "vscode";
import { CodePilotViewProvider } from "./CodePilotViewProvider";

export function activate(context: vscode.ExtensionContext) {

  const provider = new CodePilotViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      CodePilotViewProvider.viewType,
      provider
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("codepilot.ask", async () => {
      const prompt = await vscode.window.showInputBox({
        prompt: "Ask CodePilot something",
      });

      if (!prompt) return;

      vscode.window.showInformationMessage("Sending prompt to CodePilot...");

      provider.postMessageToWebview({
        command: "askPython",
        prompt: prompt,
      });
    })
  );
}

export function deactivate() {}
