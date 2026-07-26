// Load data from Local Storage
let books = JSON.parse(localStorage.getItem("books")) || [];

displayBooks();

// Add Book
function addBook() {

    let bookId = document.getElementById("bookId").value.trim();
    let title = document.getElementById("title").value.trim();
    let member = document.getElementById("member").value.trim();
    let issueDate = document.getElementById("issueDate").value;
    let dueDate = document.getElementById("dueDate").value;
    let returnDate = document.getElementById("returnDate").value;

    if (
        bookId === "" ||
        title === "" ||
        member === "" ||
        issueDate === "" ||
        dueDate === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }

    let status = "";
    let overdueDays = 0;

    const today = new Date();

    if (returnDate !== "") {

        let ret = new Date(returnDate);
        let due = new Date(dueDate);

        if (ret > due) {
            status = "Overdue";
            overdueDays = Math.ceil(
                (ret - due) / (1000 * 60 * 60 * 24)
            );
        } else {
            status = "Returned";
        }

    } else {

        let due = new Date(dueDate);

        if (today > due) {
            status = "Overdue";
            overdueDays = Math.ceil(
                (today - due) / (1000 * 60 * 60 * 24)
            );
        } else {
            status = "Issued";
        }
    }

    let book = {

        issue_id: books.length + 1,

        book_id: bookId,

        title: title,

        member_name: member,

        issue_date: issueDate,

        due_date: dueDate,

        return_date: returnDate || "-",

        status: status,

        overdue: overdueDays
    };

    books.push(book);

    localStorage.setItem("books", JSON.stringify(books));

    clearForm();

    displayBooks();

    alert("Book Issue Saved Successfully.");
}

// Display Books
function displayBooks(list = books) {

    let table = document.getElementById("tableBody");

    let msg = document.getElementById("message");

    table.innerHTML = "";

    if (list.length === 0) {

        msg.innerHTML = "No Records Found.";

        document.getElementById("count").innerHTML = "Showing 0 Records";

        return;
    }

    msg.innerHTML = "";

    document.getElementById("count").innerHTML =
        "Showing " + list.length + " Records";

    // Overdue first
    list.sort((a, b) => {

        if (a.status === "Overdue" && b.status !== "Overdue") return -1;

        if (a.status !== "Overdue" && b.status === "Overdue") return 1;

        return 0;
    });

    list.forEach(book => {

        let color = "";

        if (book.status === "Issued")
            color = "issued";

        if (book.status === "Returned")
            color = "returned";

        if (book.status === "Overdue")
            color = "overdue";

        table.innerHTML += `

        <tr>

        <td>${book.issue_id}</td>

        <td>${book.book_id}</td>

        <td>${book.title}</td>

        <td>${book.member_name}</td>

        <td>${book.issue_date}</td>

        <td>${book.due_date}</td>

        <td>${book.return_date}</td>

        <td class="${color}">${book.status}</td>

        <td>${book.overdue}</td>

        </tr>

        `;
    });

}

// Search
function searchBooks() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let result = books.filter(book =>

        book.title.toLowerCase().includes(value) ||

        book.member_name.toLowerCase().includes(value)

    );

    displayBooks(result);

}

// Filter
function filterBooks() {

    let filter = document.getElementById("filter").value;

    if (filter === "All") {

        displayBooks();

        return;
    }

    let result = books.filter(book =>

        book.status === filter

    );

    displayBooks(result);

}

// Clear Form
function clearForm() {

    document.getElementById("bookId").value = "";

    document.getElementById("title").value = "";

    document.getElementById("member").value = "";

    document.getElementById("issueDate").value = "";

    document.getElementById("dueDate").value = "";

    document.getElementById("returnDate").value = "";

}