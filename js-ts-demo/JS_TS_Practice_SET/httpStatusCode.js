function getStatusCategory(code){

    if(code >= 200 && code <= 299){
        console.log("Success");
    }
    else if(code >= 300 && code <= 399){
        console.log("Redirect");
    }
    else if(code >= 400 && code <= 499){
        console.log("Client-Error");
    }
    else if(code >= 500 && code <= 599){
        console.log("Server Error");
    }else{
        console.log("Unknown");
    }
}
getStatusCategory(200)
getStatusCategory(404)
getStatusCategory(503)
getStatusCategory(99);