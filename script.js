function darkMode()
{
document.body.classList.toggle("dark");
}

function openForm()
{	
	document.getElementById("bookingForm").style.display="block"
}

function closeForm() {
	document.getElementById("bookingForm").style.display="none"
}

function sendMessage()
{
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let tickets = document.getElementById("tickets").value;
    let time = document.getElementById("time").value;

    if(name == "")
    {
        alert("Name cannot be empty");
        return false;
    }

    if(name.length < 3)
    {
        alert("Name must contain at least 3 characters");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email))
    {
        alert("Enter a valid email address");
        return false;
    }

    if(tickets == "")
    {
        alert("Please enter number of tickets");
        return false;
    }

    if(tickets <= 0)
    {
        alert("Number of tickets must be greater than 0");
        return false;
    }

    if(time == "")
    {
        alert("Please select a show time");
        return false;
    }

    alert("Booking submitted successfully!");
    return true;
}