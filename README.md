# 🏔️ TrekStay

**TrekStay** is a full-stack web application inspired by Airbnb that allows users to explore, list, and review travel stays and destinations. Built on an **MVC architecture**, the platform provides secure user authentication, cloud-based media management, and interactive map visualizations.

🔗 **Live Demo:** [Explore TrekStay Live](https://trekstay-tnk6.onrender.com/listing)  
*(Note: Hosted on Render's free tier—please allow 30–50 seconds for the initial server wake-up if inactive.)*

---

## ✨ Key Features

* **Property Management:** Full CRUD functionality for creating, editing, and deleting stay listings.
* **Authentication & Authorization:** Secure signup/login using Passport.js and MongoDB-backed sessions (`connect-mongo`), ensuring only listing and review owners can modify or delete their content.
* **Cloud Image Uploads:** Integrated Multer and Cloudinary for handling and storing listing photos.
* **Interactive Maps:** Geocoding and location pinning powered by the Mapbox SDK and GeoJSON.
* **Search & Filtering:** Dynamic search by destination/title keyword and maximum price limits, plus a Dark/Light theme toggle.
* **Reviews & Ratings:** Authenticated users can leave star ratings and feedback on listings.
* **Server-Side Form Validation:** Strict schema validation using Joi and custom middleware to sanitize and validate incoming data before hitting the database.

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas, Mongoose
* **Frontend:** EJS, Bootstrap 5, Vanilla JavaScript
* **Authentication:** Passport.js, `express-session`, `connect-mongo`
* **Cloud & APIs:** Cloudinary, Mapbox SDK
* **Deployment:** Render

---

## 🚀 Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Naut1yal/trekstay-fullstack-web.git
   cd trekstay-fullstack-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**  
   Create a `.env` file in the root directory and add your credentials:
   ```env
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   ```

4. **Start the server:**
   ```bash
   node index.js
   ```
   Open `http://localhost:8080/listing` in your browser.
