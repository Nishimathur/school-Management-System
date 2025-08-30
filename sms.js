let tbody = document.getElementById("tbody");
let searchs = document.getElementById("search");

let data = [ 
    { Roll: 101, Name: "Krishna khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 102, Name: "Rohini khare", Class: 12, section: "A", Maths: 70, Physics: 75, Chemistry: 85, IT: 65 },
    { Roll: 103, Name: "Kamini khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 104, Name: "Damini khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 105, Name: "Shalini khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 106, Name: "Taniya khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 107, Name: "Rohit khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 108, Name: "Ram khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 109, Name: "Chaman khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 },
    { Roll: 110, Name: "Baban khare", Class: 12, section: "A", Maths: 26, Physics: 77, Chemistry: 85, IT: 85 }
];

// Display Data
function display(displayData = data) {
    tbody.innerHTML = "";
    for (let i of displayData) {
        let Row = tbody.insertRow();

        Row.insertCell().innerText = i.Roll;
        Row.insertCell().innerText = i.Name;
        Row.insertCell().innerText = i.Class;
        Row.insertCell().innerText = i.section;
        Row.insertCell().innerText = i.Maths;
        Row.insertCell().innerText = i.Physics;
        Row.insertCell().innerText = i.Chemistry;
        Row.insertCell().innerText = i.IT;

        // Update button
        let updbtn = Row.insertCell();
        updbtn.innerHTML = `<button onclick="updateData(${i.Roll})"  class="updateData">Update</button>`;

        // Delete button
        let delbtn = Row.insertCell();
        delbtn.innerHTML = `<button onclick="deleteData(${i.Roll})" class="RemoveData" >Delete</button>`;
    }
}

// Search
let InputData = document.getElementById("InputData")
function Search()
{
    Inp = InputData.value;
    let NewData = data.filter((D)=>D.Name.toLocaleLowerCase().includes(Inp));
    display(NewData);
}

// Delete
function deleteData(roll) {
    if (confirm("Are you sure you want to delete this student?")) {
        data = data.filter(obj => obj.Roll !== roll);
        display();
    }
}

// Update
function updateData(roll) {
    let index = data.findIndex(obj => obj.Roll === roll);
    if (index !== -1) {
        let student = data[index];

        let name = prompt("Enter new name:", student.Name);
        let maths = parseInt(prompt("Enter Maths marks:", student.Maths));
        let physics = parseInt(prompt("Enter Physics marks:", student.Physics));
        let chemistry = parseInt(prompt("Enter Chemistry marks:", student.Chemistry));
        let it = parseInt(prompt("Enter IT marks:", student.IT));

        if (name && !isNaN(maths) && !isNaN(physics) && !isNaN(chemistry) && !isNaN(it)) {
            student.Name = name;
            student.Maths = maths;
            student.Physics = physics;
            student.Chemistry = chemistry; 
            student.IT = it;
            display();
        } else {
            alert("Invalid input. Update canceled.");
        }
    }
}

display();

