function showDescription(descript)  {
    $("#description").html("Description:"+descript) 
}
function hideDescription()  {
    $("#description").html("") 
}


function validate(){
    var zipcode=$("#zipcode").val();
    if (zipcode.length!=5){
        alter("Zipcode not valid!");
        return False
    }
}
