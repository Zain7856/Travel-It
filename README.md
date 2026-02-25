# Travel - Premium Travel Booking Platform

A full-stack travel booking application with frontend and backend, featuring package selection, booking management, and user authentication.

## 🌟 Features

### Frontend Features
- **Modern UI/UX** with responsive design
- **Package Selection**: Economy, Premium, and VIP packages
- **Destination Booking**: 6+ popular destinations
- **User Authentication**: Sign up/Sign in system
- **Booking Management**: Complete booking flow
- **User Profile**: Dashboard with booking history
- **Contact Form**: Get in touch with support

### Backend Features
- **RESTful API** with Express.js
- **User Management**: Registration and authentication
- **Booking System**: Create and manage bookings
- **Contact Management**: Handle contact form submissions
- **Security**: Rate limiting, CORS, helmet
- **Data Validation**: Input validation and error handling

## 🏗️ Architecture

### Frontend Structure
```
P1/
├── Components/
│   ├── Header/          # Dynamic header component
│   └── Footer/          # Dynamic footer component
├── Pages/
│   ├── Home/            # Home page
│   ├── About us/        # About page
│   ├── Packages/        # Package selection
│   ├── Booking/         # Booking form
│   ├── Sign in/         # User authentication
│   ├── Sign up/         # User registration
│   ├── Profile/         # User dashboard
│   └── Contact/         # Contact page
└── assets/css/          # Global styles
```

### Backend Structure
```
P1/
├── server.js            # Main server file
├── package.json         # Dependencies
├── .env                 # Environment variables
└── .gitignore          # Git ignore file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd P1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the server**
   ```bash
   # For development
   npm run dev
   
   # For production
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:5000
   - API: http://localhost:5000/api

## 📦 Available Packages

### Economy Package - $899
- Economy Class Flights
- 3-Star Hotel Accommodation
- Airport to Hotel Transfer
- Currency Exchange - $6000
- Basic City Tours

### Premium Package - $1299
- First Class Flights
- 4-Star Hotel Accommodation
- Sedan Car (Destination Only)
- Currency Exchange - $8000
- eSIM with 30GB Data
- Daily Breakfast Included

### VIP Package - $2299
- VIP Suite & Private Jet
- 5-Star Luxury Hotel
- SUV with Private Driver (All Destinations)
- Currency Exchange - $30,000-$50,000
- 2 eSIMs with 50GB Each
- All Meals Included
- 24/7 Personal Concierge

## 🗺️ Available Destinations

- **Paris, France** - 7 days from $1,499
- **Dubai, UAE** - 5 days from $1,699
- **Santorini, Greece** - 5 days from $1,399
- **Rome, Italy** - 6 days from $1,299
- **Bali, Indonesia** - 8 days from $999
- **New York City, USA** - 4 days from $1,199

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:userId` - Get user bookings
- `PUT /api/bookings/:id` - Update booking status

### Contact
- `POST /api/contact` - Submit contact form

### Data
- `GET /api/packages` - Get available packages
- `GET /api/destinations` - Get available destinations

## 🛡️ Security Features

- **Helmet.js** for security headers
- **CORS** for cross-origin requests
- **Rate Limiting** to prevent abuse
- **Input Validation** for all endpoints
- **Environment Variables** for sensitive data

## 📱 Frontend Technologies

- **HTML5** with semantic markup
- **CSS3** with modern features
- **JavaScript (ES6+)** with modules
- **Font Awesome** for icons
- **Google Fonts** for typography

## 🔧 Backend Technologies

- **Node.js** runtime environment
- **Express.js** web framework
- **JWT** for authentication (ready to implement)
- **bcryptjs** for password hashing (ready to implement)
- **Nodemailer** for email functionality (ready to implement)

## 🎨 Design Features

- **Responsive Design** - Works on all devices
- **Modern UI** - Clean and intuitive interface
- **Smooth Animations** - CSS transitions and transforms
- **Component-Based** - Reusable components
- **Color Scheme** - Professional travel theme

## 📝 Usage

### For Users
1. Browse available packages and destinations
2. Sign up or sign in to your account
3. Select your preferred package and destination
4. Complete the booking form
5. Manage your bookings in your profile

### For Developers
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🚀 Deployment

### Frontend (GitHub Pages)
1. Build the frontend
2. Deploy to GitHub Pages
3. Configure custom domain if needed

### Backend (Heroku/Railway/Render)
1. Set up environment variables
2. Deploy to your preferred platform
3. Configure database if needed
4. Update frontend API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, please contact:
- Email: info@travel.com
- Phone: +1 (555) 123-4567
- Website: [Travel Platform](https://travel.com)

## 🔄 Version History

- **v1.0.0** - Initial release with full frontend and backend
- **v0.9.0** - Frontend-only version with localStorage
- **v0.8.0** - Basic structure and components

---

**Built with ❤️ by the Travel Team**
