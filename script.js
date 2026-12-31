function getValues(event) {
    event.preventDefault()
    const nameinput= document . getElementById("name");
    const mark1= document . getElementById("mark1");
    const mark2= document . getElementById("mark2");
    const mark3= document . getElementById("mark3");
    const mark4= document . getElementById("mark4");
    const mark5= document . getElementById("mark5");
    let finalpass = (parseInt(mark1.value) >= 35 && parseInt(mark2.value) >= 35 && parseInt(mark3.value) >= 35 && parseInt(mark4.value) >= 35 && parseInt(mark5.value) >= 35) ? "PASS" : "FAIL";
    if(nameinput.value != "" && mark1.value != "" && mark2.value != "" && mark3.value != "" && mark4.value != "" && mark5.value != "") {
        let sum = parseInt(mark1.value) + parseInt(mark2.value) + parseInt(mark3.value) + parseInt(mark4.value) + parseInt(mark5.value);
        let finalresult = sum / 5;
        console.log("Student Name:" + nameinput.value);
        console.log("Mark1:" + mark1.value);
        console.log("Mark2:" + mark2.value);
        console.log("Mark3:" + mark3.value);
        console.log("Mark4:" + mark4.value);
        console.log("Mark5:" + mark5.value);
        console.log("Total:" + sum);
        console.log("Final value:" + finalresult);
        document.getElementById("displayName").innerText = nameinput.value;
        document.getElementById("displayMark1").innerText = mark1.value;
        document.getElementById("displayMark2").innerText = mark2.value;
        document.getElementById("displayMark3").innerText = mark3.value;
        document.getElementById("displayMark4").innerText = mark4.value;
        document.getElementById("displayMark5").innerText = mark5.value;
        document.getElementById("displayTotal").innerText = sum;
        document.getElementById("displayFinalResult").innerText = finalresult;
        document.getElementById("displayPassFail").innerText = finalpass;
    }
    else{
        alert("Please fill all values  ");
    }
}
    function clearValues(event) {
        document.getElementById("name").value = "";
        document.getElementById("mark1").value = "";
        document.getElementById("mark2").value = "";
        document.getElementById("mark3").value = "";
        document.getElementById("mark4").value = "";
        document.getElementById("mark5").value = "";
        document.getElementById("displayName").innerText = "";
        document.getElementById("displayMark1").innerText = "";
        document.getElementById("displayMark2").innerText = "";
        document.getElementById("displayMark3").innerText = "";
        document.getElementById("displayMark4").innerText = "";
        document.getElementById("displayMark5").innerText = "";
        document.getElementById("displayTotal").innerText = "";
        document.getElementById("displayFinalResult").innerText = "";
        document.getElementById("displayPassFail").innerText = "";
    }
