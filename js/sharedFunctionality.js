
//START GLOBAL ALERT
/*function globalAlert(alertLevel, message) {

    document.getElementById("globalAlert").classList.remove("hide");
    document.getElementById("globalAlert").classList.add(alertLevel);
    document.getElementById("globalAlert").classList.add("animated");
    document.getElementById("globalAlert").innerHTML = message;

    setTimeout(function () {
        document.getElementById("globalAlert").classList.add("hide");
        document.getElementById("globalAlert").classList.remove(alertLevel);
    }, 5000);

}*/


let brrowserWindowWidth = window.innerWidth;

const TodayFormatStamp = () => {

    let today;
    var date = new Date();
    let theMonth = (date.getMonth() + 1);
    if (theMonth < 10) {
        theMonth = "0" + theMonth
    }
    let theDay = date.getDate();
    if (theDay < 10) {
        theDay = "0" + theDay;
    }
    today = theMonth + "/" + theDay + "/" + date.getFullYear();

    return today;

}

const timeStamp = () => {

    let today;
    var date = new Date();
    let theMonth = (date.getMonth() + 1);
    if (theMonth < 10) {
        theMonth = "0" + theMonth
    }
    let theDay = date.getDate();
    if (theDay < 10) {
        theDay = "0" + theDay;
    }
    today = date.getFullYear() + "-" + theMonth + "-" + theDay;

    return today;

}

const toggleMobileNav = (whichElem) => {

    if (whichElem === "mobileNav") {//navbar-collapse collapse
        if (document.querySelector(".collapse.navbar-collapse")) {
            document.querySelector(".navbar-collapse").classList.remove("collapse");
            document.querySelector(".navbar-collapse").classList.add("show");
        } else {
            document.querySelector(".navbar-collapse").classList.remove("show");
            document.querySelector(".navbar-collapse").classList.add("collapse");
        }

    }


}

/*
                    <li class="nav-item">
                        <a class="nav-link active" href="https://aaronrs2002.github.io/time-clock/">Time Clock</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="https://aaronrs2002.github.io/task-master/">Task Master</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="https://aaronrs2002.github.io/analyze-bank-files/">Budget</a>
                    </li>
*/

let navData = [{ name: "<i class='fas fa-user'></i> Profiles & Events", address: "https://aaronrs2002.github.io/profile-app/?" + gaParam + "&" }, { name: "Task Master", address: "https://aaronrs2002.github.io/task-master/?" + gaParam + "&" }, { name: "Time-Clock", address: "https://aaronrs2002.github.io/time-clock/?" + gaParam + "&" }, { name: "Budget", address: "https://aaronrs2002.github.io/budget-app/?" + gaParam + "&" }, { name: "Analyze bank records", address: "https://aaronrs2002.github.io/analyze-bank-files/?" + gaParam + "&" }, { name: "Invoice Builder", address: "https://aaronrs2002.github.io/invoice-builder/?" + gaParam + "&" }];

let navLinkHTML = "";
for (let i = 0; i < navData.length; i++) {
    let active = "";
    if (navData[i].name === document.querySelector("title").innerHTML) {
        active = "active";
    }
    navLinkHTML = navLinkHTML + "<li class='nav-item'> <a class='nav-link " + active + "' href=" + navData[i].address + ">" + navData[i].name + "</a></li>";
}
document.getElementById("navLinkTarget").innerHTML = navLinkHTML;

/*UPDATED 1-27-2025 GRAB ALL TIMELOCK TASK, NOT JUST THE ACTIVE ONES FROM THE TASKMASTER*/
function buildTaskMenu() {
    let taskListHTML = document.getElementById("taskTarget").innerHTML = " <option value='default'>Select task/ticket if available</option>";
    let tempTasks = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.indexOf(":timeClock") !== -1) {
            let taskName = key.substring(key.indexOf(":") + 1, key.length - 10);
            if (tempTasks.indexOf(taskName) === -1 && taskName !== ":") {
                taskListHTML = taskListHTML + "<option value-='" + taskName + "'>" + taskName + "</option>";
                tempTasks.push(taskName);
            }



        }
    }
    document.getElementById("taskTarget").innerHTML = taskListHTML;


    if (localStorage.getItem("taskList")) {
        let taskListHTML = document.getElementById("taskTarget").innerHTML;
        let tempList = JSON.parse(localStorage.getItem("taskList"));
        for (let i = 0; i < tempList.length; i++) {
            if (tempTasks.indexOf(tempList[i].task) === -1) {
                taskListHTML = taskListHTML + "<option  value='" + tempList[i].task + "'>" + tempList[i].task + "</option>";
                tempTasks.push(tempList[i].task);
            }

        }

        document.getElementById("taskTarget").innerHTML = taskListHTML;

    }

}

if (localStorage.getItem("guestData") && document.querySelector("select[name='emailOptions']") && document.querySelector("input[name='email']")) {
    let guestData = JSON.parse(localStorage.getItem("guestData"));
    let emailOptionsHTML = "<option value='default'  >Select Email if available</option>";
    for (let i = 0; i < guestData.length; i++) {
        emailOptionsHTML = emailOptionsHTML + `<option value="${guestData[i].email}">${guestData[i].email}</option>`;
    }
    document.querySelector("select[name='emailOptions']").innerHTML = emailOptionsHTML;
}

function addUser() {
    let whichEmail = document.querySelector("select[name='emailOptions']").value;
    if (whichEmail === "default") {
        return false;
    } else {
        document.querySelector("input[name='email']").value = whichEmail;
    }
}


if (localStorage.getItem("guestData") && document.querySelector("select[name='emailOptions']") && document.querySelector("input[name='email']")) {
    let guestData = JSON.parse(localStorage.getItem("guestData"));
    let emailOptionsHTML = "<option value='default'  >Select Email if available</option>";
    for (let i = 0; i < guestData.length; i++) {
        emailOptionsHTML = emailOptionsHTML + `<option value="${guestData[i].email}">${guestData[i].email}</option>`;
    }

    document.querySelector("select[name='emailOptions']").innerHTML = emailOptionsHTML

    /*
     <select class="form-control" name="userOptions" onChange="addUser()">
    */

} else {
    if (document.querySelector("select[name='emailOptions']")) {
        document.querySelector("select[name='emailOptions']").classList.add("hide");
    }

}

function addUser() {
    let whichEmail = document.querySelector("select[name='emailOptions']").value;
    if (whichEmail === "default") {
        document.querySelector("input[name='email']").value = "";
        return false;
    } else {
        document.querySelector("input[name='email']").value = whichEmail;
    }


}