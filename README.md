# Mapty 🗺️

A location-based workout tracking application built with **Vanilla JavaScript**, allowing users to log running and cycling activities directly on an interactive map.

## 🌐 Live Demo

[View Live Project](https://elyardev.github.io/Mapty/)

## 📌 About The Project

Mapty is a workout tracking application that helps users record and organize their physical activities based on their geographical location.

By using the browser's Geolocation API and an interactive map powered by Leaflet, users can select a location, enter their workout details, and visualize their activities through map markers.

The application supports two workout types: running and cycling, each with its own specific data and calculated metrics.

## ✨ Features

- **Geolocation:** Automatically detects the user's current location.
- **Interactive Map:** Displays an interactive map using Leaflet and OpenStreetMap.
- **Workout Tracking:** Add running and cycling workouts by clicking on the map.
- **Dynamic Workout Forms:** Automatically adjusts input fields based on the selected workout type.
- **Workout Calculations:** Automatically calculates running pace and cycling speed.
- **Workout Markers:** Displays workout locations with custom map markers and popups.
- **Workout Navigation:** Click on a workout to navigate to its location on the map.
- **Data Persistence:** Saves workout information using Local Storage.
- **Input Validation:** Validates workout inputs before creating new activities.
- **Object-Oriented Architecture:** Uses JavaScript classes, inheritance, and encapsulation to organize application logic.

## 🛠️ Built With

- HTML5
- CSS4
- JavaScript (ES6+)
- Leaflet.js
- OpenStreetMap
- Geolocation API
- Local Storage API

## 🏃 Workout Types

### Running

Users can record running activities with the following information:

- Distance (km)
- Duration (min)
- Cadence (steps/min)

The application automatically calculates the running pace in minutes per kilometer.

### Cycling

Users can record cycling activities with the following information:

- Distance (km)
- Duration (min)
- Elevation Gain (m)

The application automatically calculates cycling speed in kilometers per hour.

## 🧠 Concepts Practiced

- Object-Oriented Programming (OOP)
- Classes and Inheritance
- Private Class Fields
- Encapsulation
- Constructor Functions
- The `this` Keyword and Method Binding
- Array Methods (`map`, `find`, `forEach`)
- Event Delegation
- Event Handling
- DOM Manipulation
- Geolocation API
- Working with External Libraries
- JSON and Local Storage
- Data Validation
- Dynamic HTML Rendering

## ⚙️ Getting Started

### Prerequisites

- A modern web browser.
- A code editor such as Visual Studio Code.
- A local development server (Live Server recommended).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ElyarDev/Mapty.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Mapty
   ```

3. Open the project using Visual Studio Code.

4. Run the application with Live Server.

5. Allow location access when prompted by your browser.

**Note:** Geolocation requires a secure context (HTTPS or localhost) and user permission.

## 📂 Project Structure

```text
Mapty/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🌐 Map Provider

The map is powered by [Leaflet](https://leafletjs.com/) and uses map tiles from [OpenStreetMap](https://www.openstreetmap.org/).

## 👨‍💻 Author

**Elyar**

- GitHub: [@ElyarDev](https://github.com/ElyarDev)
- Repository: [Mapty](https://github.com/ElyarDev/Mapty)
- Live Demo: [Mapty](https://elyardev.github.io/Mapty/)

---

If you found this project interesting, feel free to explore the repository!