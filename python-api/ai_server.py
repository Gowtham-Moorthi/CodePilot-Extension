from flask import Flask, request, jsonify

app = Flask(__name__)

@app.post("/ask")
def ask():
    data = request.get_json()

    prompt = data.get("prompt", "")
    files = data.get("files", [])

    print(f"Received prompt: {prompt}")
    print(f"Received {len(files)} files:")

    for i, file in enumerate(files):
        name = file.get("name", "Unnamed")
        content = file.get("content", "")
        print(f"--- File #{i+1} ---")
        print(f"Name: {name}")
        print(f"Content:\n{content}")
        print("------------------")

    # Dummy response
    return jsonify({
        "response": f"Python dummy: You asked → {prompt} and sent {len(files)} files"
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)
