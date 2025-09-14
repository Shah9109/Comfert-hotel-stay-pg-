# Comfort Stay & PG - Hotel & PG Business Website

A modern, responsive website for Hotel & PG business built with React.js, Tailwind CSS, and Firebase.

## 🌟 Features

### Frontend Features
- **Responsive Design**: Fully mobile-friendly and desktop-optimized
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Image Gallery**: Interactive photo gallery with lightbox functionality
- **Contact Forms**: Multiple contact and booking forms
- **Reviews System**: Customer review submission and display
- **Pricing Plans**: Detailed pricing for different room types
- **Facilities Showcase**: Comprehensive facilities listing with icons

### Backend Features
- **Firebase Integration**: Real-time database and authentication
- **Contact Management**: Store and manage contact form submissions
- **Booking System**: Handle room booking requests
- **Review Management**: Approve and manage customer reviews
- **Admin Dashboard**: Complete admin panel for managing all data

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd comfort-stay-pg
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project
   - Enable Firestore Database
   - Get your Firebase configuration
   - Update `src/firebase/config.js` with your Firebase credentials

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Get your web app configuration
5. Update `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
```

## 📁 Project Structure

```
comfort-stay-pg/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Facilities.js
│   │   ├── Gallery.js
│   │   ├── Pricing.js
│   │   ├── Reviews.js
│   │   ├── Contact.js
│   │   └── Admin.js
│   ├── firebase/
│   │   ├── config.js
│   │   └── firestore.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Colors
Update the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        // ... your color palette
      }
    }
  }
}
```

### Content
- Update business information in each page component
- Replace placeholder images with your actual photos
- Modify pricing in `src/pages/Pricing.js`
- Update contact information in `src/pages/Contact.js`

### Styling
- Modify `src/index.css` for global styles
- Update component-specific styles in individual files
- Use Tailwind CSS classes for responsive design

## 📱 Pages Overview

### 1. Home Page
- Hero section with image slideshow
- About section with key features
- Facilities overview
- Customer testimonials
- Call-to-action sections

### 2. About Us
- Company story and mission
- Team information
- Core values
- Achievement statistics

### 3. Facilities
- Detailed facilities listing
- Icons and descriptions
- Additional services
- Maintenance information

### 4. Gallery
- Photo gallery with categories
- Lightbox functionality
- Filter by room type/facility

### 5. Pricing
- Room type pricing
- Monthly/daily rates
- Additional services
- FAQ section

### 6. Reviews
- Customer reviews display
- Review submission form
- Rating system
- Admin approval system

### 7. Contact
- Contact form
- Booking form
- Google Maps integration
- Contact information

### 8. Admin Dashboard
- Contact message management
- Booking request handling
- Review approval system
- Statistics overview

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init hosting
   ```

4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `build` folder to Netlify
3. Configure environment variables in Netlify dashboard

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

## 🔒 Security

- All forms include client-side validation
- Firebase security rules should be configured
- Admin dashboard should be protected with authentication
- Input sanitization for all user inputs

## 📊 Analytics

Consider integrating:
- Google Analytics
- Firebase Analytics
- Hotjar for user behavior tracking

## 🛠️ Maintenance

### Regular Updates
- Update dependencies regularly
- Monitor Firebase usage and costs
- Backup Firestore data
- Update content and images

### Performance Optimization
- Optimize images (use WebP format)
- Implement lazy loading
- Use CDN for static assets
- Monitor Core Web Vitals

## 📞 Support

For support and questions:
- Email: info@comfortstay.com
- Phone: +91 98765 43210

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 Changelog

### Version 1.0.0
- Initial release
- Complete website with all features
- Firebase integration
- Admin dashboard
- Responsive design

---

**Built with ❤️ for Comfort Stay & PG**
# Comfert-hotel-stay-pg-
