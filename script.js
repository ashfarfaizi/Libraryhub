// Simulated Database (In real implementation, this would be Java backend with MySQL)
let books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0-7432-7356-5", category: "Fiction", status: "Available", issuedTo: null },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0-06-112008-4", category: "Fiction", status: "Issued", issuedTo: 1 },
    { id: 3, title: "Clean Code", author: "Robert C. Martin", isbn: "978-0-13-235088-4", category: "Technology", status: "Available", issuedTo: null }
];

let members = [
    { id: 1, name: "John Doe", email: "john@email.com", phone: "1234567890", address: "123 Main St", booksIssued: 1, status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@email.com", phone: "0987654321", address: "456 Oak Ave", booksIssued: 0, status: "Active" }
];

let transactions = [
    { id: 1, memberId: 1, bookId: 2, issueDate: "2024-01-15", dueDate: "2024-02-15", returnDate: null, status: "Issued", fine: 0 }
];

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    event.target.classList.add('active');

    // Update content based on section
    if (sectionName === 'books') {
        displayBooks();
    } else if (sectionName === 'members') {
        displayMembers();
        updateMemberDropdowns();
    } else if (sectionName === 'transactions') {
        displayTransactions();
        updateDropdowns();
    } else if (sectionName === 'reports') {
        displayReports();
    }
}

// Book Management
function addBook(event) {
    event.preventDefault();
    
    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;
    const isbn = document.getElementById('bookISBN').value;
    const category = document.getElementById('bookCategory').value;

    const newBook = {
        id: books.length + 1,
        title: title,
        author: author,
        isbn: isbn,
        category: category,
        status: "Available",
        issuedTo: null
    };

    books.push(newBook);
    showMessage("Book added successfully!", "success");
    event.target.reset();
    displayBooks();
    simulateJavaBackend("Book.addBook()", "INSERT INTO books VALUES (...)");
}

function displayBooks() {
    const tbody = document.getElementById('booksTableBody');
    tbody.innerHTML = '';

    books.forEach(book => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td>${book.category}</td>
            <td><span style="padding: 5px 10px; border-radius: 15px; background: ${book.status === 'Available' ? 'rgba(16, 172, 132, 0.8)' : 'rgba(255, 107, 107, 0.8)'}; color: white;">${book.status}</span></td>
            <td>
                <button class="btn btn-danger" onclick="deleteBook(${book.id})">Delete</button>
            </td>
        `;
    });
}

function searchBooks() {
    const searchTerm = document.getElementById('searchBooks').value.toLowerCase();
    const results = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.isbn.toLowerCase().includes(searchTerm)
    );

    const resultsDiv = document.getElementById('bookResults');
    if (searchTerm.length > 0) {
        resultsDiv.innerHTML = `
            <h4 style="color: white; margin-top: 1rem;">Search Results (${results.length})</h4>
            ${results.map(book => `
                <div style="background: rgba(255, 255, 255, 0.1); padding: 1rem; margin: 0.5rem 0; border-radius: 10px;">
                    <strong style="color: white;">${book.title}</strong><br>
                    <span style="color: rgba(255, 255, 255, 0.8);">by ${book.author}</span><br>
                    <small style="color: rgba(255, 255, 255, 0.6);">ISBN: ${book.isbn} | Status: ${book.status}</small>
                </div>
            `).join('')}
        `;
    } else {
        resultsDiv.innerHTML = '';
    }
}

function deleteBook(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        books = books.filter(book => book.id !== id);
        showMessage("Book deleted successfully!", "success");
        displayBooks();
        simulateJavaBackend("Book.deleteBook()", "DELETE FROM books WHERE id = " + id);
    }
}

// Member Management
function addMember(event) {
    event.preventDefault();
    
    const name = document.getElementById('memberName').value;
    const email = document.getElementById('memberEmail').value;
    const phone = document.getElementById('memberPhone').value;
    const address = document.getElementById('memberAddress').value;

    const newMember = {
        id: members.length + 1,
        name: name,
        email: email,
        phone: phone,
        address: address,
        booksIssued: 0,
        status: "Active"
    };

    members.push(newMember);
    showMessage("Member added successfully!", "success");
    event.target.reset();
    displayMembers();
    simulateJavaBackend("Member.addMember()", "INSERT INTO members VALUES (...)");
}

function displayMembers() {
    const tbody = document.getElementById('membersTableBody');
    tbody.innerHTML = '';

    members.forEach(member => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${member.id}</td>
            <td>${member.name}</td>
            <td>${member.email}</td>
            <td>${member.phone}</td>
            <td>${member.booksIssued}</td>
            <td><span style="padding: 5px 10px; border-radius: 15px; background: ${member.status === 'Active' ? 'rgba(16, 172, 132, 0.8)' : 'rgba(255, 107, 107, 0.8)'}; color: white;">${member.status}</span></td>
            <td>
                <button class="btn btn-danger" onclick="deleteMember(${member.id})">Delete</button>
            </td>
        `;
    });
}

function searchMembers() {
    const searchTerm = document.getElementById('searchMembers').value.toLowerCase();
    const results = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm) ||
        member.email.toLowerCase().includes(searchTerm) ||
        member.phone.includes(searchTerm)
    );

    const resultsDiv = document.getElementById('memberResults');
    if (searchTerm.length > 0) {
        resultsDiv.innerHTML = `
            <h4 style="color: white; margin-top: 1rem;">Search Results (${results.length})</h4>
            ${results.map(member => `
                <div style="background: rgba(255, 255, 255, 0.1); padding: 1rem; margin: 0.5rem 0; border-radius: 10px;">
                    <strong style="color: white;">${member.name}</strong><br>
                    <span style="color: rgba(255, 255, 255, 0.8);">${member.email}</span><br>
                    <small style="color: rgba(255, 255, 255, 0.6);">Phone: ${member.phone} | Books: ${member.booksIssued}</small>
                </div>
            `).join('')}
        `;
    } else {
        resultsDiv.innerHTML = '';
    }
}

function deleteMember(id) {
    const member = members.find(m => m.id === id);
    if (member && member.booksIssued > 0) {
        showMessage("Cannot delete member with issued books!", "error");
        return;
    }
    
    if (confirm('Are you sure you want to delete this member?')) {
        members = members.filter(member => member.id !== id);
        showMessage("Member deleted successfully!", "success");
        displayMembers();
        simulateJavaBackend("Member.deleteMember()", "DELETE FROM members WHERE id = " + id);
    }
}

// Transaction Management
function issueBook(event) {
    event.preventDefault();
    
    const memberId = parseInt(document.getElementById('issueMember').value);
    const bookId = parseInt(document.getElementById('issueBook').value);
    const dueDate = document.getElementById('dueDate').value;

    const book = books.find(b => b.id === bookId);
    const member = members.find(m => m.id === memberId);

    if (book.status === 'Issued') {
        showMessage("Book is already issued!", "error");
        return;
    }

    const newTransaction = {
        id: transactions.length + 1,
        memberId: memberId,
        bookId: bookId,
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: dueDate,
        returnDate: null,
        status: "Issued",
        fine: 0
    };

    transactions.push(newTransaction);
    book.status = "Issued";
    book.issuedTo = memberId;
    member.booksIssued++;

    showMessage("Book issued successfully!", "success");
    event.target.reset();
    displayTransactions();
    simulateJavaBackend("Transaction.issueBook()", "INSERT INTO transactions VALUES (...); UPDATE books SET status='Issued'");
}

function returnBook(event) {
    event.preventDefault();
    
    const transactionId = parseInt(document.getElementById('returnTransactionId').value);
    const returnDate = document.getElementById('returnDate').value;
    const condition = document.getElementById('bookCondition').value;

    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction || transaction.status === 'Returned') {
        showMessage("Invalid transaction ID or book already returned!", "error");
        return;
    }

    const book = books.find(b => b.id === transaction.bookId);
    const member = members.find(m => m.id === transaction.memberId);

    // Calculate fine for overdue books
    const dueDate = new Date(transaction.dueDate);
    const returnDateObj = new Date(returnDate);
    const daysOverdue = Math.max(0, Math.ceil((returnDateObj - dueDate) / (1000 * 60 * 60 * 24)));
    const fine = daysOverdue * 2; // $2 per day overdue

    transaction.returnDate = returnDate;
    transaction.status = "Returned";
    transaction.fine = fine;
    book.status = "Available";
    book.issuedTo = null;
    member.booksIssued--;

    showMessage(`Book returned successfully! ${fine > 0 ? `Fine: ${fine}` : ''}`, "success");
    event.target.reset();
    displayTransactions();
    simulateJavaBackend("Transaction.returnBook()", "UPDATE transactions SET status='Returned'; UPDATE books SET status='Available'");
}

function displayTransactions() {
    const tbody = document.getElementById('transactionsTableBody');
    tbody.innerHTML = '';

    transactions.forEach(transaction => {
        const book = books.find(b => b.id === transaction.bookId);
        const member = members.find(m => m.id === transaction.memberId);
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${member ? member.name : 'Unknown'}</td>
            <td>${book ? book.title : 'Unknown'}</td>
            <td>${transaction.issueDate}</td>
            <td>${transaction.dueDate}</td>
            <td>${transaction.returnDate || 'Not Returned'}</td>
            <td><span style="padding: 5px 10px; border-radius: 15px; background: ${transaction.status === 'Returned' ? 'rgba(16, 172, 132, 0.8)' : 'rgba(255, 107, 107, 0.8)'}; color: white;">${transaction.status}</span></td>
            <td>${transaction.fine}</td>
        `;
    });
}

function updateDropdowns() {
    // Update member dropdown
    const memberSelect = document.getElementById('issueMember');
    memberSelect.innerHTML = '<option value="">Select Member</option>';
    members.filter(m => m.status === 'Active').forEach(member => {
        memberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
    });

    // Update book dropdown
    const bookSelect = document.getElementById('issueBook');
    bookSelect.innerHTML = '<option value="">Select Book</option>';
    books.filter(b => b.status === 'Available').forEach(book => {
        bookSelect.innerHTML += `<option value="${book.id}">${book.title}</option>`;
    });

    // Set default due date (2 weeks from today)
    const today = new Date();
    const twoWeeksLater = new Date(today.getTime() + (14 * 24 * 60 * 60 * 1000));
    document.getElementById('dueDate').value = twoWeeksLater.toISOString().split('T')[0];
    document.getElementById('returnDate').value = today.toISOString().split('T')[0];
}

function updateMemberDropdowns() {
    updateDropdowns();
}

// Reports
function displayReports() {
    // Update statistics
    document.getElementById('totalBooks').textContent = books.length;
    document.getElementById('totalMembers').textContent = members.length;
    document.getElementById('booksIssued').textContent = books.filter(b => b.status === 'Issued').length;
    
    // Calculate overdue books
    const today = new Date();
    const overdueCount = transactions.filter(t => 
        t.status === 'Issued' && new Date(t.dueDate) < today
    ).length;
    document.getElementById('overdueBooks').textContent = overdueCount;

    // Display popular books (books that have been issued most)
    const bookIssueCount = {};
    transactions.forEach(t => {
        bookIssueCount[t.bookId] = (bookIssueCount[t.bookId] || 0) + 1;
    });

    const popularBooksDiv = document.getElementById('popularBooks');
    const sortedBooks = Object.entries(bookIssueCount)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);

    popularBooksDiv.innerHTML = sortedBooks.map(([bookId, count]) => {
        const book = books.find(b => b.id == bookId);
        return book ? `
            <div style="background: rgba(255, 255, 255, 0.1); padding: 1rem; margin: 0.5rem 0; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong style="color: white;">${book.title}</strong><br>
                    <small style="color: rgba(255, 255, 255, 0.8);">by ${book.author}</small>
                </div>
                <div style="background: rgba(84, 160, 255, 0.8); color: white; padding: 5px 15px; border-radius: 15px; font-weight: bold;">
                    ${count} times
                </div>
            </div>
        ` : '';
    }).join('') || '<p style="color: white; text-align: center; margin-top: 2rem;">No data available</p>';

    // Display overdue books
    displayOverdueBooks();
}

function displayOverdueBooks() {
    const tbody = document.getElementById('overdueTableBody');
    tbody.innerHTML = '';

    const today = new Date();
    const overdueTransactions = transactions.filter(t => 
        t.status === 'Issued' && new Date(t.dueDate) < today
    );

    overdueTransactions.forEach(transaction => {
        const book = books.find(b => b.id === transaction.bookId);
        const member = members.find(m => m.id === transaction.memberId);
        const daysOverdue = Math.ceil((today - new Date(transaction.dueDate)) / (1000 * 60 * 60 * 24));
        const fine = daysOverdue * 2;
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${member ? member.name : 'Unknown'}</td>
            <td>${book ? book.title : 'Unknown'}</td>
            <td>${transaction.dueDate}</td>
            <td style="color: #ff6b6b; font-weight: bold;">${daysOverdue} days</td>
            <td style="color: #ff6b6b; font-weight: bold;">${fine}</td>
            <td>
                <button class="btn" onclick="contactMember('${member ? member.email : ''}')">
                    📧 Email
                </button>
            </td>
        `;
    });

    if (overdueTransactions.length === 0) {
        const row = tbody.insertRow();
        row.innerHTML = '<td colspan="6" style="text-align: center; color: rgba(255, 255, 255, 0.8);">No overdue books! 🎉</td>';
    }
}

function contactMember(email) {
    if (email) {
        window.open(`mailto:${email}?subject=Overdue Book Reminder&body=Dear Member,%0A%0AThis is a friendly reminder that you have overdue books. Please return them at your earliest convenience.%0A%0AThank you!%0ALibrary Management System`);
    }
}

// Utility Functions
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.status-message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `status-message status-${type}`;
    messageDiv.textContent = message;

    // Insert at the top of the container
    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function simulateJavaBackend(javaMethod, sqlQuery) {
    // Simulate backend logging
    console.log(`🔧 Java Backend Call: ${javaMethod}`);
    console.log(`🗄️ MySQL Query: ${sqlQuery}`);
    
    // Update the backend status display
    const backendInfo = document.querySelector('.java-backend-info');
    const statusElements = backendInfo.querySelectorAll('div');
    statusElements[statusElements.length - 1].innerHTML = 
        '⚡ Status: <span style="color: #00ff41;">PROCESSING</span> <div class="loading"></div>';
    
    setTimeout(() => {
        statusElements[statusElements.length - 1].innerHTML = 
            '⚡ Status: <span style="color: #00ff41;">ONLINE</span>';
    }, 1000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set default due date
    const today = new Date();
    const twoWeeksLater = new Date(today.getTime() + (14 * 24 * 60 * 60 * 1000));
    document.getElementById('dueDate').value = twoWeeksLater.toISOString().split('T')[0];
    document.getElementById('returnDate').value = today.toISOString().split('T')[0];

    // Load initial data
    displayBooks();
    displayMembers();
    updateDropdowns();

    // Add some sample data for demonstration
    setTimeout(() => {
        simulateJavaBackend("LibrarySystem.initialize()", "SELECT * FROM books, members, transactions");
    }, 1000);

    // Create floating particles effect
    createFloatingParticles();
});

function createFloatingParticles() {
    const particlesContainer = document.querySelector('.bg-animation');
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.1)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 3 + 4}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.altKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showSection('books');
                break;
            case '2':
                e.preventDefault();
                showSection('members');
                break;
            case '3':
                e.preventDefault();
                showSection('transactions');
                break;
            case '4':
                e.preventDefault();
                showSection('reports');
                break;
        }
    }
});

// Add smooth scrolling and parallax effects
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.floating-shapes');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});
