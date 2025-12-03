function showFields()
 {
    let type = document.getElementById("userType").value;

    if (type === "student") {
        document.getElementById("rollDiv").style.display = "block";
        document.getElementById("deptDiv").style.display = "none";
    } 
    else if (type === "teacher") {
        document.getElementById("rollDiv").style.display = "none";
        document.getElementById("deptDiv").style.display = "block";
    } 
    else {
        document.getElementById("rollDiv").style.display = "none";
        document.getElementById("deptDiv").style.display = "none";
  
    }

}

