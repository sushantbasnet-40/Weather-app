
# React Multi-Page Weather App

## Introduction

This is a responsive Multi-Page Weather Application developed using React.js. It allows users to check live weather information for different cities around the world.

Users can select a city and view its current temperature, humidity, and weather conditions. The application also provides Celsius and Fahrenheit temperature options.

## Features

- Multi-page navigation using React Router.
- Live weather information from Open-Meteo API.
- City selection with six global cities.
- Display current temperature, humidity, and weather conditions.
- Celsius and Fahrenheit temperature conversion.
- Save temperature preferences using Local Storage.
- Responsive design for desktop and mobile devices.
- About and Contact pages.

## Technologies Used

- React.js – To build the user interface.
- Vite – Development environment and build tool.
- React Router DOM – To navigate between pages.
- Axios – To fetch weather data from the API.
- Open-Meteo API – To retrieve live weather information.
- CSS – To style the application.
- Local Storage – To save the user's temperature preference.

## API Choice

This project uses the Open-Meteo Weather API to retrieve current weather information.

Open-Meteo provides weather data such as temperature, relative humidity, and weather codes. It does not require an API key for this implementation.

API Endpoint:

https://api.open-meteo.com/v1/forecast

Official Website:

https://open-meteo.com/

## Cities Available

The application provides weather information for these six cities:

1. Kathmandu
2. London
3. New York
4. Tokyo
5. Dubai
6. Sydney

## Project Setup

Follow these steps to run the project on your computer.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Open the Project Folder

```bash
cd weather-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

http://localhost:5173/

## Environment Variables

This project does not require any environment variables or API keys because it uses the Open-Meteo API without authentication for this implementation.

## Project Structure

```text
weather-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Conclusion

The React Multi-Page Weather App provides a simple and user-friendly way to check live weather information. It demonstrates the use of React components, React Router, API integration, asynchronous data fetching, and Local Storage.
