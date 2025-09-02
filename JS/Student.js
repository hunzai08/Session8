var student_data = [
    {
        "ID":1,
        "Name":"Wasay",
        "Address":"Karachi",
        "Obtain":550,
        "Total":1100
    },
    {
        "ID":2,
        "Name":"Aatika",
        "Address":"Lahore",
        "Obtain":852,
        "Total":1100
    },
    {
        "ID":3,
        "Name":"Tahreem",
        "Address":"Hyderabad",
        "Obtain":789,
        "Total":1100
    },
    {
        "ID":4,
        "Name":"Umar",
        "Address":"Pindi",
        "Obtain":988,
        "Total":1100
    },
    {
        "ID":5,
        "Name":"Tayyab",
        "Address":"Karachi",
        "Obtain":789,
        "Total":1100
    }
]
for(var i=0;i<student_data.length;i++)
{
    var percentage = (student_data[i].Obtain*100)/student_data[i].Total;
    document.getElementById("std").innerHTML += `
                    <tr class="">
                        <td scope="row">${student_data[i].ID}</td>
                        <td>${student_data[i].Name}</td>
                        <td>${student_data[i].Address}</td>
                        <td>${student_data[i].Obtain}</td>
                        <td>${student_data[i].Total}</td>
                        <td>${percentage}</td>
                    </tr>
    `;
}