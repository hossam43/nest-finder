# 🏡 NestFinder — Find Your Perfect Rental

NestFinder is a modern, interactive web application for discovering rental properties around the world. It combines powerful search, map-based exploration, smart filtering, and a unique **Dream Apartment Designer** to help users find their ideal place to stay.

---

## ✨ Features

### 🔍 Smart Search

* Search by **city, district, or address**
* Filter by:

  * Dates (check-in / check-out)
  * Number of guests
  * Property type

### 🧭 Multiple Views

* 🗺️ **Map View** (powered by Leaflet)
* 📋 **List View**
* 🔀 **Split View** (map + listings)
* 📍 **Search this area**: pan or zoom the map, then filter listings to the visible map extent (bounding-box query on lat/lng)

### 🎯 Advanced Filters

* Price range slider
* Property type (Apartment, Villa, Studio, etc.)
* Bedrooms & bathrooms
* Minimum rating
* Amenities (WiFi, Pool, AC, Gym, etc.)

### ❤️ User Experience

* Save favorite properties
* Recently viewed listings
* Compare multiple properties side-by-side
* Toast notifications & smooth UI interactions

### 🏗️ Dream Apartment Designer (Unique Feature)

* Draw your ideal apartment layout
* Add rooms (bedroom, kitchen, etc.)
* Resize, move, and customize spaces
* Get **matching property suggestions** based on your design

### 🧾 Property Details

* Image gallery
* Ratings & reviews
* Amenities list
* Interactive map location
* Booking interface (check-in, guests, pricing)

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3 (Modular structure)
* Vanilla JavaScript

### Libraries & Tools

* **Leaflet.js** → Interactive maps
* **Lucide Icons** → Icon system
* **Konva.js** → Canvas-based apartment designer
* **Google Fonts / Bunny Fonts** → Typography

---

## 📁 Project Structure

```
NestFinder/
│
├── index.html
├── css/
│   ├── general.css
│   ├── styles.css
│   ├── features.css
│   └── query.css
│
├── js/
│   ├── app.js
│   ├── compare-bundle.js
│   └── designer-bundle.js
│
└── assets/
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/hossam43/nest-finder.git
```

### 2. Open the project

Open `index.html` in your browser, or serve the folder:

```bash
npx serve .
```

> No build tools required — pure frontend project.

---

## 🧠 Key Concepts Behind the Project

* **Component-based UI structure** using modular CSS and JS
* **State management (vanilla JS)** for filters, saved items, and comparisons
* **Canvas interaction system** using Konva for real-time layout design
* **Map + Data synchronization** between listings and markers
* **User-centric UX** inspired by modern platforms like Airbnb

---

## 📌 Future Improvements

* Backend integration (Node.js / Firebase)
* Authentication system
* Real booking & payment flow
* AI-based recommendations
* Performance optimization & lazy loading
* Mobile-first enhancements

---

## 🎯 Purpose

This project is designed as a **portfolio-level application** showcasing:

* Advanced frontend engineering
* UI/UX design thinking
* Interactive systems (maps + canvas)
* Real-world product simulation

---

## 📄 License

This project is for educational and portfolio purposes.

## 👨‍💻 Author

**Hossam Ayman**
Frontend Developer | GIS Specialist