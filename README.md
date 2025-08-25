# Library Management System

A modern Library Management System with a beautiful frontend and robust Java backend.

## Features

- 📚 **Book Management**: Add, search, and manage books
- 👥 **Member Management**: Register and manage library members
- 📋 **Transaction Management**: Issue and return books with automatic fine calculation
- 📊 **Reports**: View library statistics and overdue books
- 🎨 **Modern UI**: Beautiful, responsive design with animations
- ☕ **Java Backend**: OOP implementation with MySQL database
- 🔐 **Security**: Input validation and SQL injection prevention

## File Structure

```
Library Hub/
├── index.html          # Main frontend application
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── package.json        # Project configuration
├── README.md           # This file
├── LibraryManagementSystem.java  # Main Java application
├── .java               # Complete Java backend code
└── LibraryManager.class # Compiled Java class
```

## Quick Start

### Frontend (Web Application)

1. **Open the application in your browser:**
   - Simply double-click `index.html` to open it in your default browser
   - Or use a local server for better experience

2. **Using Python HTTP Server:**
   ```bash
   python -m http.server 8000
   ```
   Then open: http://localhost:8000

3. **Using Node.js:**
   ```bash
   npm start
   ```
   Then open: http://localhost:8000

### Backend (Java Application)

1. **Prerequisites:**
   - Java JDK 8 or higher
   - MySQL Server (optional - for full database functionality)

2. **Compile and Run:**
   ```bash
   javac LibraryManagementSystem.java
   java LibraryManagementSystem
   ```

## Usage

### Frontend Features

- **Navigation**: Use the navigation buttons to switch between sections
- **Keyboard Shortcuts**: 
  - Alt+1: Books section
  - Alt+2: Members section
  - Alt+3: Transactions section
  - Alt+4: Reports section

### Backend Features

- **Interactive Console**: Follow the menu prompts
- **Database Integration**: Full MySQL database support
- **Multi-threading**: Concurrent operations support

## Technology Stack

### Frontend
- HTML5
- CSS3 (with animations and responsive design)
- Vanilla JavaScript (ES6+)

### Backend
- Java (OOP principles)
- MySQL Database
- JDBC for database connectivity
- Multi-threading support

## Database Setup

The application includes a complete MySQL database schema. To set up:

1. Install MySQL Server
2. Create a database named `library_db`
3. Update database credentials in the Java code
4. Run the application to auto-create tables

## Sample Data

The application comes with sample data:
- 5 sample books
- 3 sample members
- 1 sample transaction

## Features in Detail

### Book Management
- Add new books with title, author, ISBN, and category
- Search books by title, author, or ISBN
- View all books in a table format
- Delete books (with validation)

### Member Management
- Register new members with contact information
- Search members by name, email, or phone
- View member directory
- Delete members (with validation for issued books)

### Transaction Management
- Issue books to members
- Return books with automatic fine calculation
- View transaction history
- Track overdue books

### Reports
- Library statistics dashboard
- Popular books analysis
- Overdue books report with fine calculation
- Member activity report

## Contributing

Feel free to contribute to this project by:
- Adding new features
- Improving the UI/UX
- Fixing bugs
- Adding more documentation

## License

This project is licensed under the MIT License.

---

**Enjoy using the Library Management System! 📚✨**
