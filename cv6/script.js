var stav = 0;
function ObrazekP() {
    document.getElementById("Picture").src="https://img.magnific.com/free-photo/bird-cartoon-illustration_23-2151548303.jpg?semt=ais_hybrid&w=740&q=80";
    stav = 1;
    document.getElementById("hlaska").innerHTML="";
}

function ObrazekK() {
    document.getElementById("Picture").src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2HbKTLjGuEjSDbjYCYqG6ryhckDpiTIP9q76kUVoOEY2vxN8wjViErhvm&s=10";
    stav = 2;
    document.getElementById("hlaska").innerHTML="";
}

function Zmena() 
{
    if (stav == 1)
    {
        ObrazekK();
    }
    else if (stav == 2)
    {
        ObrazekP();
    }
    else
    {
        document.getElementById("hlaska").innerHTML="Vyber obrazek";
    }
}

function Text(x)
{
    let text = document.getElementById("tx").innerHTML;
    switch(x)
    {
        case 0:
            text += "XD ";
        break;
        case 1:
            text += ":-) ";
        break;
        case 2:
            text = "";
        break;
        case 3:
            text = text.substring(0, text.length - 1);
        break;
        case 4:
            text = text.substring(1);
        break;
    }
    document.getElementById("tx").innerHTML=text;
}