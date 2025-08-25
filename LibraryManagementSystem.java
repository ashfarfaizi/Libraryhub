import java.time.LocalDate;
import java.util.Scanner;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.CompletableFuture;

public class LibraryManagementSystem {
    private static LibraryManager libraryManager;
    private static Scanner scanner;
    private static ExecutorService executorService;
    
    public static void main(String[] args) {
        System.out.println("🏛️ WELCOME TO LIBRARY MANAGEMENT SYSTEM");
        System.out.println("==================================================");
        
        // Initialize system
        initializeSystem();
        
        // Start main application loop
        runMainLoop();
        
        // Cleanup
        cleanup();
    }
    
    private static void initializeSystem() {
        try {
            // Initialize database
            DatabaseConnection.initializeDatabase();
            
            // Initialize library manager (Singleton)
            libraryManager = LibraryManager.getInstance();
            
            // Initialize scanner for user input
            scanner = new Scanner(System.in);
            
            // Initialize thread pool for concurrent operations
            executorService = Executors.newFixedThreadPool(5);
            
            // Add some sample data if database is empty
            addSampleData();
            
            System.out.println("✅ System initialized successfully!");
            
        } catch (Exception e) {
            System.err.println("❌ System initialization failed: " + e.getMessage());
            System.exit(1);
        }
    }
    
    private static void addSampleData() {
        // Add sample books
        CompletableFuture.runAsync(() -> {
            libraryManager.addBook("The Great Gatsby", "F. Scott Fitzgerald", "978-0-7432-7356-5", "Fiction");
            libraryManager.addBook("To Kill a Mockingbird", "Harper Lee", "978-0-06-112008-4", "Fiction");
            libraryManager.addBook("Clean Code", "Robert C. Martin", "978-0-13-235088-4", "Technology");
            libraryManager.addBook("Design Patterns", "Gang of Four", "978-0-201-63361-0", "Technology");
            libraryManager.addBook("1984", "George Orwell", "978-0-452-28423-4", "Fiction");
        }, executorService);
        
        // Add sample members
        CompletableFuture.runAsync(() -> {
            libraryManager.addMember("John Doe", "john.doe@email.com", "1234567890", "123 Main St, City");
            libraryManager.addMember("Jane Smith", "jane.smith@email.com", "0987654321", "456 Oak Ave, Town");
            libraryManager.addMember("Alice Johnson", "alice.j@email.com", "5551234567", "789 Pine Rd, Village");
        }, executorService);
    }
    
    private static void runMainLoop() {
        boolean running = true;
        
        while (running) {
            displayMainMenu();
            int choice = getIntInput("Enter your choice: ");
            
            switch (choice) {
                case 1:
                    handleBookManagement();
                    break;
                case 2:
                    handleMemberManagement();
                    break;
                case 3:
                    handleTransactionManagement();
                    break;
                case 4:
                    handleReports();
                    break;
                case 5:
                    System.out.println("👋 Thank you for using Library Management System!");
                    running = false;
                    break;
                default:
                    System.out.println("❌ Invalid choice. Please try again.");
            }
        }
    }
    
    private static void displayMainMenu() {
        System.out.println("\n📚 MAIN MENU");
        System.out.println("====================");
        System.out.println("1. Book Management");
        System.out.println("2. Member Management");
        System.out.println("3. Transaction Management");
        System.out.println("4. Reports");
        System.out.println("5. Exit");
        System.out.println("-".repeat(20));
    }
    
    private static void handleBookManagement() {
        System.out.println("\n📖 BOOK MANAGEMENT");
        System.out.println("1. Add Book");
        System.out.println("2. View All Books");
        System.out.println("3. Search Books");
        System.out.println("4. Delete Book");
        
        int choice = getIntInput("Enter choice: ");
        
        switch (choice) {
            case 1:
                addBook();
                break;
            case 2:
                viewAllBooks();
                break;
            case 3:
                searchBooks();
                break;
            case 4:
                deleteBook();
                break;
            default:
                System.out.println("❌ Invalid choice.");
        }
    }
    
    private static void addBook() {
        System.out.println("\n➕ ADD NEW BOOK");
        String title = getStringInput("Enter book title: ");
        String author = getStringInput("Enter author name: ");
        String isbn = getStringInput("Enter ISBN: ");
        String category = getStringInput("Enter category: ");
        
        if (libraryManager.addBook(title, author, isbn, category)) {
            System.out.println("✅ Book added successfully!");
        } else {
            System.out.println("❌ Failed to add book.");
        }
    }
    
    private static void viewAllBooks() {
        System.out.println("\n📚 ALL BOOKS");
        System.out.println("====================================================================================================");
        System.out.printf("%-5s %-30s %-25s %-20s %-15s %-10s%n", 
                "ID", "Title", "Author", "ISBN", "Category", "Status");
        System.out.println("----------------------------------------------------------------------------------------------------");
        
        libraryManager.getAllBooks().forEach(book -> {
            System.out.printf("%-5d %-30s %-25s %-20s %-15s %-10s%n",
                    book.getId(),
                    truncate(book.getTitle(), 28),
                    truncate(book.getAuthor(), 23),
                    book.getIsbn(),
                    book.getCategory(),
                    book.getStatus().getValue());
        });
    }
    
    private static void searchBooks() {
        String searchTerm = getStringInput("Enter search term: ");
        List<Book> results = libraryManager.searchBooks(searchTerm);
        
        System.out.printf("\n🔍 SEARCH RESULTS (%d found)%n", results.size());
        if (!results.isEmpty()) {
            System.out.println("=" + "=".repeat(100));
            System.out.printf("%-5s %-30s %-25s %-20s %-15s %-10s%n", 
                    "ID", "Title", "Author", "ISBN", "Category", "Status");
            System.out.println("-".repeat(100));
            
            results.forEach(book -> {
                System.out.printf("%-5d %-30s %-25s %-20s %-15s %-10s%n",
                        book.getId(),
                        truncate(book.getTitle(), 28),
                        truncate(book.getAuthor(), 23),
                        book.getIsbn(),
                        book.getCategory(),
                        book.getStatus().getValue());
            });
        } else {
            System.out.println("No books found matching your search.");
        }
    }
    
    private static void deleteBook() {
        int bookId = getIntInput("Enter book ID to delete: ");
        if (libraryManager.deleteBook(bookId)) {
            System.out.println("✅ Book deleted successfully!");
        } else {
            System.out.println("❌ Failed to delete book.");
        }
    }
    
    private static void handleMemberManagement() {
        System.out.println("\n👥 MEMBER MANAGEMENT");
        System.out.println("1. Add Member");
        System.out.println("2. View All Members");
        System.out.println("3. Search Members");
        System.out.println("4. Delete Member");
        
        int choice = getIntInput("Enter choice: ");
        
        switch (choice) {
            case 1 -> addMember();
            case 2 -> viewAllMembers();
            case 3 -> searchMembers();
            case 4 -> deleteMember();
            default -> System.out.println("❌ Invalid choice.");
        }
    }
    
    private static void addMember() {
        System.out.println("\n➕ ADD NEW MEMBER");
        String name = getStringInput("Enter member name: ");
        String email = getStringInput("Enter email: ");
        String phone = getStringInput("Enter phone: ");
        String address = getStringInput("Enter address: ");
        
        if (libraryManager.addMember(name, email, phone, address)) {
            System.out.println("✅ Member added successfully!");
        } else {
            System.out.println("❌ Failed to add member.");
        }
    }
    
    private static void viewAllMembers() {
        System.out.println("\n👥 ALL MEMBERS");
        System.out.println("=" + "=".repeat(90));
        System.out.printf("%-5s %-25s %-25s %-15s %-5s %-10s%n", 
                "ID", "Name", "Email", "Phone", "Books", "Status");
        System.out.println("-".repeat(90));
        
        libraryManager.getAllMembers().forEach(member -> {
            System.out.printf("%-5d %-25s %-25s %-15s %-5d %-10s%n",
                    member.getId(),
                    truncate(member.getName(), 23),
                    truncate(member.getEmail(), 23),
                    member.getPhone(),
                    member.getBooksIssued(),
                    member.getStatus().getValue());
        });
    }
    
    private static void searchMembers() {
        String searchTerm = getStringInput("Enter search term: ");
        var results = libraryManager.searchMembers(searchTerm);
        
        System.out.printf("\n🔍 SEARCH RESULTS (%d found)%n", results.size());
        if (!results.isEmpty()) {
            System.out.println("=" + "=".repeat(90));
            System.out.printf("%-5s %-25s %-25s %-15s %-5s %-10s%n", 
                    "ID", "Name", "Email", "Phone", "Books", "Status");
            System.out.println("-".repeat(90));
            
            results.forEach(member -> {
                System.out.printf("%-5d %-25s %-25s %-15s %-5d %-10s%n",
                        member.getId(),
                        truncate(member.getName(), 23),
                        truncate(member.getEmail(), 23),
                        member.getPhone(),
                        member.getBooksIssued(),
                        member.getStatus().getValue());
            });
        } else {
            System.out.println("No members found matching your search.");
        }
    }
    
    private static void deleteMember() {
        int memberId = getIntInput("Enter member ID to delete: ");
        if (libraryManager.deleteMember(memberId)) {
            System.out.println("✅ Member deleted successfully!");
        } else {
            System.out.println("❌ Failed to delete member.");
        }
    }
    
    private static void handleTransactionManagement() {
        System.out.println("\n📋 TRANSACTION MANAGEMENT");
        System.out.println("1. Issue Book");
        System.out.println("2. Return Book");
        System.out.println("3. View All Transactions");
        System.out.println("4. View Overdue Books");
        
        int choice = getIntInput("Enter choice: ");
        
        switch (choice) {
            case 1 -> issueBook();
            case 2 -> returnBook();
            case 3 -> viewAllTransactions();
            case 4 -> viewOverdueBooks();
            default -> System.out.println("❌ Invalid choice.");
        }
    }
    
    private static void issueBook() {
        System.out.println("\n📤 ISSUE BOOK");
        int memberId = getIntInput("Enter member ID: ");
        int bookId = getIntInput("Enter book ID: ");
        int loanDays = getIntInput("Enter loan duration (days, default 14): ");
        
        if (loanDays <= 0) loanDays = 14; // Default loan period
        
        if (libraryManager.issueBook(memberId, bookId, loanDays)) {
            System.out.println("✅ Book issued successfully!");
        } else {
            System.out.println("❌ Failed to issue book.");
        }
    }
    
    private static void returnBook() {
        System.out.println("\n📥 RETURN BOOK");
        int transactionId = getIntInput("Enter transaction ID: ");
        
        if (libraryManager.returnBook(transactionId, LocalDate.now())) {
            System.out.println("✅ Book returned successfully!");
        } else {
            System.out.println("❌ Failed to return book.");
        }
    }
    
    private static void viewAllTransactions() {
        System.out.println("\n📋 ALL TRANSACTIONS");
        System.out.println("=" + "=".repeat(110));
        System.out.printf("%-5s %-8s %-7s %-12s %-12s %-12s %-12s %-8s%n", 
                "ID", "MemberID", "BookID", "Issue Date", "Due Date", "Return Date", "Status", "Fine");
        System.out.println("-".repeat(110));
        
        libraryManager.getAllTransactions().forEach(transaction -> {
            System.out.printf("%-5d %-8d %-7d %-12s %-12s %-12s %-12s $%-7.2f%n",
                    transaction.getId(),
                    transaction.getMemberId(),
                    transaction.getBookId(),
                    transaction.getIssueDate(),
                    transaction.getDueDate(),
                    transaction.getReturnDate() != null ? transaction.getReturnDate().toString() : "Not Returned",
                    transaction.getStatus().getValue(),
                    transaction.getFine());
        });
    }
    
    private static void viewOverdueBooks() {
        libraryManager.generateOverdueReport();
    }
    
    private static void handleReports() {
        System.out.println("\n📊 REPORTS");
        System.out.println("1. Library Statistics");
        System.out.println("2. Overdue Books Report");
        System.out.println("3. Member Activity Report");
        
        int choice = getIntInput("Enter choice: ");
        
        switch (choice) {
            case 1 -> displayLibraryStatistics();
            case 2 -> libraryManager.generateOverdueReport();
            case 3 -> generateMemberActivityReport();
            default -> System.out.println("❌ Invalid choice.");
        }
    }
    
    private static void displayLibraryStatistics() {
        LibraryStatistics stats = libraryManager.getLibraryStatistics();
        System.out.println(stats);
    }
    
    private static void generateMemberActivityReport() {
        System.out.println("\n👥 MEMBER ACTIVITY REPORT");
        System.out.println("=" + "=".repeat(80));
        System.out.printf("%-5s %-25s %-15s %-10s %-15s%n", 
                "ID", "Name", "Email", "Books", "Status");
        System.out.println("-".repeat(80));
        
        libraryManager.getAllMembers().forEach(member -> {
            System.out.printf("%-5d %-25s %-15s %-10d %-15s%n",
                    member.getId(),
                    truncate(member.getName(), 23),
                    truncate(member.getEmail(), 13),
                    member.getBooksIssued(),
                    member.getStatus().getValue());
        });
    }
    
    private static void cleanup() {
        try {
            // Close scanner
            if (scanner != null) {
                scanner.close();
            }
            
            // Shutdown executor service
            if (executorService != null) {
                executorService.shutdown();
            }
            
            // Close database connection
            DatabaseConnection.closeConnection();
            
            System.out.println("🔒 System cleanup completed.");
            
        } catch (Exception e) {
            System.err.println("❌ Error during cleanup: " + e.getMessage());
        }
    }
    
    // Utility methods for input handling
    private static int getIntInput(String prompt) {
        while (true) {
            try {
                System.out.print(prompt);
                return Integer.parseInt(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("❌ Please enter a valid number.");
            }
        }
    }
    
    private static String getStringInput(String prompt) {
        System.out.print(prompt);
        return scanner.nextLine().trim();
    }
    
    private static String truncate(String str, int maxLength) {
        if (str == null) return "";
        return str.length() > maxLength ? str.substring(0, maxLength - 3) + "..." : str;
    }
}
