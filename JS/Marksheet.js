var mark_data = [
    {
        "Name":"Umar",
        "English":10,
        "Urdu":38,
        "Math":80,
        "Physics":75,
        "Chemistry":70,
        "Islamiat":90
    },
    {
        "Name":"Wasay",
        "English":50,
        "Urdu":30,
        "Math":83,
        "Physics":45,
        "Chemistry":70,
        "Islamiat":80
    },
    {
        "Name":"Vinesh",
        "English":30,
        "Urdu":30,
        "Math":60,
        "Physics":15,
        "Chemistry":50,
        "Islamiat":30
    },
    {
        "Name":"Anus",
        "English":10,
        "Urdu":38,
        "Math":80,
        "Physics":75,
        "Chemistry":70,
        "Islamiat":90
    },
    {
        "Name":"Mannan",
        "English":10,
        "Urdu":38,
        "Math":80,
        "Physics":75,
        "Chemistry":70,
        "Islamiat":90
    },
    {
        "Name":"Hanna",
        "English":1,
        "Urdu":3,
        "Math":8,
        "Physics":7,
        "Chemistry":7,
        "Islamiat":9
    }
]

for(var i=0;i<mark_data.length;i++)
{
    var total = 600;
    var obtain = mark_data[i].Chemistry+mark_data[i].English+mark_data[i].Islamiat+mark_data[i].Math+mark_data[i].Urdu+mark_data[i].Physics;
    var percentage = (obtain*100)/total;
    var Grade = "";
    
    if(percentage>=90)
        Grade = "A+";
    else if(percentage>=85)
        Grade = "A";
    else if(percentage>=80)
        Grade = "B+";
    else if(percentage>=75)
        Grade = "B";
    else if(percentage>=70)
        Grade = "C+";
    else if(percentage>=65)
        Grade = "C";
    else if(percentage>=60)
        Grade = "D+";
    else if(percentage>=55)
        Grade = "D";
    else if(percentage>=50)
        Grade = "G";
    else
        Grade = "F";

    document.getElementById("std_marks").innerHTML +=`
            <tr class="">
                    <td scope="row">${mark_data[i].Name}</td>
                    <td>${mark_data[i].English}</td>
                    <td>${mark_data[i].Physics}</td>
                    <td>${mark_data[i].Urdu}</td>
                    <td>${mark_data[i].Chemistry}</td>
                    <td>${mark_data[i].Math}</td>
                    <td>${mark_data[i].Islamiat}</td>
                    <td>${total}</td>
                    <td>${obtain}</td>
                    <td>${percentage}</td>
                    <td>${Grade}</td>
                </tr>
    `;
}