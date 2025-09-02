var mark_dat = [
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
for(var i=0;mark_dat.length;i++)
{
    var obtain = mark_dat[i].Chemistry+mark_dat[i].English+mark_dat[i].Islamiat+mark_dat[i].Math+mark_dat[i].Urdu+mark_dat[i].Physics;
    var total = 100;

    var re_math = (mark_dat[i].Math>=50) ? "Pass" : "Fail";
    var re_urdu = (mark_dat[i].Urdu>=50) ? "Pass" : "Fail";
    var re_phy = (mark_dat[i].Physics>=50) ? "Pass" : "Fail";
    var re_chm = (mark_dat[i].Chemistry>=50) ? "Pass" : "Fail";
    var re_isl = (mark_dat[i].Islamiat>=50) ? "Pass" : "Fail";
    var re_eng = (mark_dat[i].English>=50) ? "Pass" : "Fail";

    document.getElementById("data").innerHTML +=`
            <div class="table-responsive p-4">
                <table class="table table-primary table-bordered">
                    
                    <thead>
                        <tr>
                            <th scope="col" colspan="4"><h3><center class="bg-success">${mark_dat[i].Name}</center></h3></th>
                        </tr>
                        <tr>
                            <th scope="col">Subject</th>
                            <th scope="col">Obtain Marks</th>
                            <th scope="col">Total Marks</th>
                            <th scope="col">Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="">
                            <td scope="row">Physics</td>
                            <td>${mark_dat[i].Physics}</td>
                            <td>${total}</td>
                            <td>${re_phy}</td>
                        </tr>
                        <tr class="">
                            <td scope="row">Chemistry</td>
                            <td>${mark_dat[i].Chemistry}</td>
                            <td>${total}</td>
                            <td>${re_chm}</td>
                        </tr>
                        <tr class="">
                            <td scope="row">Urdu</td>
                            <td>${mark_dat[i].Urdu}</td>
                            <td>${total}</td>
                            <td>${re_urdu}</td>
                        </tr>
                        <tr class="">
                            <td scope="row">English</td>
                            <td>${mark_dat[i].English}</td>
                            <td>${total}</td>
                            <td>${re_eng}</td>
                        </tr>
                        <tr class="">
                            <td scope="row">Islmait</td>
                            <td>${mark_dat[i].Islamiat}</td>
                            <td>${total}</td>
                            <td>${re_isl}</td>
                        </tr>
                        <tr class="">
                            <td scope="row">Math</td>
                            <td>${mark_dat[i].Math}</td>
                            <td>${total}</td>
                            <td>${re_math}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
    `;
}