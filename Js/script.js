document.getElementById("appointmentForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    localStorage.setItem("patientName", name);
    localStorage.setItem("patientPhone", phone);

    alert("Appointment Booked Successfully!");

    console.log(localStorage.getItem("patientName"));
    console.log(localStorage.getItem("patientPhone"));

    this.reset();
});