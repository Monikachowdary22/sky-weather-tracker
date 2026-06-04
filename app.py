from flask import Flask, render_template, request, jsonify
import requests

# Create the Flask application.
app = Flask(__name__)

# Add your OpenWeatherMap API key here.
# You can get a free key from https://openweathermap.org/api
API_KEY = "YOUR_API_KEY_HERE"


@app.route("/")
def home():
    # Show the main web page.
    return render_template("index.html")


@app.route("/weather")
def get_weather():
    # Read the city name sent by JavaScript.
    city = request.args.get("city")

    # Check that the user entered a city.
    if not city:
        return jsonify({"error": "Please enter a city name."}), 400

    # Build the OpenWeatherMap API URL.
    api_url = "https://api.openweathermap.org/data/2.5/weather"

    # Store the API parameters in a simple dictionary.
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"
    }

    try:
        # Send a request to OpenWeatherMap.
        response = requests.get(api_url, params=params, timeout=10)

        # If the city is not found, OpenWeatherMap returns 404.
        if response.status_code == 404:
            return jsonify({"error": "City not found. Please try another city."}), 404

        # If the API key is missing or wrong, show a helpful message.
        if response.status_code == 401:
            return jsonify({"error": "API key is missing or invalid. Please update app.py."}), 401

        # Handle any other API problem.
        if response.status_code != 200:
            return jsonify({"error": "Unable to fetch weather data right now."}), 500

        # Convert the API response into Python data.
        data = response.json()

        # Pick only the data we need for the frontend.
        weather_data = {
            "city": data["name"],
            "country": data["sys"]["country"],
            "temperature": round(data["main"]["temp"]),
            "condition": data["weather"][0]["main"],
            "description": data["weather"][0]["description"].title(),
            "humidity": data["main"]["humidity"],
            "wind_speed": data["wind"]["speed"],
            "icon": data["weather"][0]["icon"],
            "is_night": data["weather"][0]["icon"].endswith("n")
        }

        # Send the clean weather data back to JavaScript.
        return jsonify(weather_data)

    except requests.exceptions.RequestException:
        # This runs if there is an internet or connection problem.
        return jsonify({"error": "Network error. Please check your connection."}), 500


if __name__ == "__main__":
    # Run the app in debug mode for learning and development.
    app.run(debug=True)
