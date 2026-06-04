# Sky Weather Tracker

Sky Weather Tracker is a beginner-friendly weather web app built with Python Flask, HTML, CSS, and JavaScript. It uses the OpenWeatherMap API to search for live city weather and displays the result in a polished, responsive interface.

The project is designed for a 3rd-year Computer Science portfolio: the Python code is simple, the folder structure is GitHub-ready, and the UI includes smooth animations, rounded cards, loading states, weather icons, and dynamic backgrounds.

## Features

- Search weather by city name
- Display city name, temperature, weather condition, humidity, wind speed, and weather icon
- Dynamic weather backgrounds:
  - Sunny: bright blue sky with sun
  - Cloudy: soft clouds
  - Rainy: rain animation
  - Snowy: snow effect
  - Night: dark blue gradient sky
  - Thunderstorm: dark background with lightning flash
- Sky blue theme using `#87CEEB`
- Modern rounded card layout
- Responsive design for mobile and desktop
- Loading animation while fetching data
- Error handling for missing city names, city not found, invalid API key, and network issues

## High-Level Design

```text
User
  |
  v
Frontend (HTML + CSS + JS)
  |
  v
Flask Backend (Python)
  |
  v
OpenWeatherMap API
  |
  v
Weather Data
  |
  v
Display Results + Dynamic Background
```

## Project Structure

```text
sky-weather-tracker/
|
|-- app.py
|-- requirements.txt
|-- README.md
|
|-- templates/
|   |-- index.html
|
|-- static/
|   |-- css/
|   |   |-- style.css
|   |
|   |-- js/
|   |   |-- script.js
|   |
|   |-- images/
|       |-- sunny.png
|       |-- cloudy.png
|       |-- rainy.png
|       |-- snow.png
|       |-- thunder.png
|
|-- screenshots/
```

## Installation Steps

1. Clone or download this project.
2. Open the project folder in VS Code or another editor.
3. Open a terminal in the project folder.
4. Install the required packages:

```bash
pip install flask requests
```

5. Add your OpenWeatherMap API key in `app.py`.
6. Run the Flask app:

```bash
python app.py
```

7. Open the local website in your browser:

```text
http://127.0.0.1:5000
```

## API Setup Instructions

1. Go to [OpenWeatherMap](https://openweathermap.org/).
2. Create a free account.
3. Open your account dashboard.
4. Create or copy an API key.
5. Open `app.py`.
6. Replace this line:

```python
API_KEY = "YOUR_API_KEY_HERE"
```

with your real API key:

```python
API_KEY = "your_openweathermap_api_key"
```

New API keys can take a little time to activate. If you get an API key error, wait a few minutes and try again.

## Screenshots

Add screenshots of your project here after running it locally.

```text
screenshots/home-page.png
screenshots/weather-result.png
screenshots/mobile-view.png
```

## GitHub Upload Instructions

1. Create a new repository on GitHub named `sky-weather-tracker`.
2. Open a terminal inside the project folder.
3. Run these commands:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/sky-weather-tracker.git
git push -u origin main
```

4. Refresh your GitHub repository page to confirm the project was uploaded.

## Notes for Students

- Keep your API key private when possible.
- Do not upload screenshots with personal information.
- You can improve this project by adding a five-day forecast, geolocation, or recent search history.
