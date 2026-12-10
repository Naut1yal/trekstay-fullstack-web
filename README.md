TrekStay is a full-stack web application inspired by Airbnb that allows users to explore, list, and review travel stays and destinations. 

Built on an MVC architecture, the platform provides secure user authentication, cloud-based media management, and interactive map visualizations.

Key Features:

    1 Property Management: Full CRUD functionality for creating, editing, and deleting stay listings.

    2 Authentication & Authorization: Secure signup/login using Passport.js and MongoDB-backed sessions (connect-mongo), ensuring only listing and review owners can modify or delete their content.

    3 Cloud Image Uploads: Integrated Multer and Cloudinary for handling and storing listing photos.

    4 Interactive Maps: Geocoding and location pinning powered by the Mapbox SDK and GeoJSON.

    5 Search & Filtering: Dynamic search by keyword and maximum price limits.

    6 Reviews & Ratings: Authenticated users can leave star ratings and feedback on listings.

    7 Server-Side Form Validation: Strict schema validation using (Joi) and custom middleware to sanitize and validate incoming listing and review data before hitting the database.
    
Tech Stack: Node.js, Express.js, MongoDB, Mongoose, EJS, Bootstrap 5, Passport.js, Cloudinary, Mapbox.

website link: https://trekstay-tnk6.onrender.com/listing


