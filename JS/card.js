var card_data = [

    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    },
    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    },
    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    },
    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    },
    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    },
    {
        "picture":"RES/pic1.jpg",
        "title":"HP Laptop i5 6 Gen",
        "price":75000,
        "discount":50000
    },
    {
        "picture":"RES/pic2.jpg",
        "title":"DELL Laptop i5 6 Gen",
        "price":95000,
        "discount":70000
    }
]

for(var i=0;i<card_data.length;i++)
{
    document.getElementById("card").innerHTML +=`
            <div class="col-2 p-2">
                <a href="" style="text-decoration: none;">
                    <div class="card">
                        <img class="card-img-top" src="${card_data[i].picture}" alt="Title" />
                        <div class="card-body">
                            <h4 class="card-title">${card_data[i].title}</h4>
                            <p class="card-text"><strike>RS.${card_data[i].price} </strike> <br> RS.${card_data[i].discount} </p>
                        </div>
                    </div>
                </a>
            </div>
    `;
}

