import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)

APP_URL = os.getenv("PRESENTLY_APP_URL", "https://devritesh08-presently-app-wmm3i8.streamlit.app/")
GITHUB_URL = os.getenv("PRESENTLY_GITHUB_URL", "https://github.com/DevRitesh08/Presently")


@app.route("/")
def home():
    """Render the Presently product showcase landing page."""
    return render_template("index.html", app_url=APP_URL, github_url=GITHUB_URL)


@app.route("/health")
def health():
    """Return service liveness metadata for Vercel/container checks."""
    return jsonify({"status": "ok", "service": "presently-showcase"})


if __name__ == "__main__":
    app.run(debug=True, port=5002)
