let CRUD = "add";
let editModule = false;
let savedHours = [];
let keyListArr = [];
for (let i = 0; i < localStorage.length; i++) {

    const key = localStorage.key(i);

    //console.log("localStorage.key(i): " + localStorage.key(i))
    if (key.indexOf(":timeClock") !== -1) {
        let exisitngHrs = JSON.parse(localStorage.getItem(localStorage.key(i)));
        if (keyListArr.indexOf(key) === -1) {
            savedHours.push({ [localStorage.key(i)]: exisitngHrs });
            keyListArr.push(key);
        }


    }



}


const selectWord = () => {
    let wordSelected = document.querySelector("#localList").value;
    if (wordSelected === "default") {
        return false;
    }

    document.querySelector("[name='updateWord']").value = taskList[wordSelected].task;
    document.querySelector("select[name='taskStatus']").value = taskList[wordSelected].taskStatus;
    document.querySelector("[name='taskDetails']").value = taskList[wordSelected].taskDetails;
    //"details":"info:01/09/2025",


    let detailsDate = taskList[wordSelected].details.substring(taskList[wordSelected].details.length - 4, taskList[wordSelected].details.length);
    let detailYrStr = taskList[wordSelected].details.substring(taskList[wordSelected].details.length - 4, taskList[wordSelected].details.length);
    let detailsMoStr = taskList[wordSelected].details.substring(taskList[wordSelected].details.length - 10, taskList[wordSelected].details.length - 8);
    let detailsDyStr = taskList[wordSelected].details.substring(taskList[wordSelected].details.length - 5, taskList[wordSelected].details.length - 7);

    document.querySelector("[name='taskYear']").value = detailYrStr;
    document.querySelector("[name='taskMonth']").value = detailsMoStr;
    document.querySelector("[name='taskDay']").value = detailsDyStr;

    /*START DATE BEGIN*/
    let startDate = timeStamp();
    if (taskList[wordSelected].startDate !== undefined) {
        startDate = taskList[wordSelected].startDate;
    }

    // let startDate = taskList[wordSelected].details.substring(taskList[wordSelected].details.length - 4, taskList[wordSelected].details.length);
    let startYrStr = startDate.substring(0, 4);
    let startMoStr = startDate.substring(5, 7);
    let startDyStr = startDate.substring(8, 10);

    document.querySelector("[name='startYear']").value = startYrStr;
    document.querySelector("[name='startMonth']").value = startMoStr;
    document.querySelector("[name='startDay']").value = startDyStr;


    /*START DATE END*/


    let taskDetails = taskList[wordSelected].details;
    if (taskDetails.indexOf("info") !== -1) {
        taskDetails = "info";
    }
    if (taskDetails.indexOf("warning") !== -1) {
        taskDetails = "warning";
    }
    if (taskDetails.indexOf("danger") !== -1) {
        taskDetails = "danger";
    }
    document.querySelector("[name='updateDefinition']").value = taskDetails;

}

const buildList = (data, num) => {
    taskList = data;
    let tempData = [];
    let taskDetails = "No Details";
    let tempStatus = "open";
    // console.log("JSON.stringify(taskList[0]): " + JSON.stringify(taskList[0][0].details));
    for (let i = 0; i < taskList.length; i++) {

        let endStamp = taskList[i].details.substring(taskList[i].details.indexOf(":") + 7, taskList[i].details.indexOf(":") + 11) + "-" +
            taskList[i].details.substring(taskList[i].details.indexOf(":") + 1, taskList[i].details.indexOf(":") + 3) + "-" +
            taskList[i].details.substring(taskList[i].details.indexOf(":") + 4, taskList[i].details.indexOf(":") + 6);
        tempData.push({ title: taskList[i].title, start: taskList[i].startDate, end: endStamp });
    }
    let groceryListHTML = "";
    for (let i = 0; i < data.length; i++) {

        if (data[i].details === undefined) {

        } else {
            details = data[i].details;
        }

        if (data[i].taskDetails === undefined) {

        } else {
            taskDetails = data[i].taskDetails;


        }
        if (data[i].taskStatus === undefined) {

        } else {
            tempStatus = data[i].taskStatus;
            console.log("tempStatus: " + tempStatus);
        }
        let colorCode = "danger";
        if (data[i].finished) {
            colorCode = "success";
        }
        let urgencyColor = "info";
        if (LenghtOfTime(data[i].details.substring(data[i].details.indexOf(":") + 1)) < 2) {
            urgencyColor = "warning";
        }
        if (LenghtOfTime(data[i].details.substring(data[i].details.indexOf(":") + 1)) < 0) {
            urgencyColor = "danger";
        }


        let whatIsTheURL = window.location;
        let targetEmail = "default@email.com";

        if (whatIsTheURL.toString().indexOf("3000") !== -1) {
            targetEmail = "your@emailcom";
        }

        let appurl = "https://aaronrs2002.github.io/task-master/";


        if (whatIsTheURL.toString().indexOf(":3000") !== -1) {
            appurl = "http://192.168.0.88:3000/";
        }
        let shareHref = `${appurl}?details=${encodeURIComponent(data[i].details)}&taskDetails=${encodeURIComponent(data[i].taskDetails)}&finished=${encodeURIComponent(data[i].finished)}&startDate=${encodeURIComponent(data[i].startDate)}&task=${encodeURIComponent(data[i].task)}&taskStatus=${encodeURIComponent(tempStatus)}&`;

        emailTicket = `${targetEmail}?subject=${encodeURIComponent("Adding Ticket: " + data[i].task)}&body=${encodeURIComponent(shareHref)}`;

        let shareBt = `<a href="mailto:${emailTicket}" target="_blank" class="btn btn-info py-2"><i class="far fa-share-square"></i> Share Ticket</a>`;

        console.log("shareBt: " + shareBt);


        /*  groceryListHTML = groceryListHTML + "<li onClick='editList(" + i + ")' class='d-flex list-group-item pointer list-group-item-" + colorCode
              + "' data-finished='" + data[i].finished + "'  data-num='" + i + "' data-name='" + data[i].task + "' id='ticket-" + i + "'><div class='row'> <div class='p-2 col-md-10'><ul class='list-unstyled'><li class='p-2'> <button title='Deletes records of this task in all modules.' class='btn btn-danger btn-sm' onClick='deleteTask(" + i + ")'><i  class='far fa-trash-alt'></i></button> <label> Ticket Title: " + data[i].task + "</label></li><li class='p-2'><span class='badge bg bg-" + urgencyColor + "'>" +
              LenghtOfTime(data[i].details.substring(data[i].details.indexOf(":") + 1)) + " Days until time is up.</span></li><li><span class='badge bg bg-" + data[i].details.substring(0, data[i].details.indexOf(":"))
              + "'>" + data[i].details.substring(data[i].details.indexOf(":") + 1) + " STATUS: " + tempStatus.toUpperCase() + "</span></li></ul></div><div class='col-md-12' data-details='" + i + "' ><ul class='list-unstyled'><li><h5>Task Status: " + tempStatus + "</h5></li><li><label>Ticket Details: </label><p>" + taskDetails + "</p></li><li>" + shareBt + "<div><i>If you want to share the budget, events and profiles select \"Build your own task list\". Then select  \"Download\" inside the \"Editing Panel\". </i></div></li></ul></div></div></li>";*/
        groceryListHTML += `<li onClick='editList(${i})' class='list-group-item pointer list-group-item-${colorCode}' data-finished='${data[i].finished}'  data-num='${i}' data-name='${data[i].task}' id='ticket-${i}'><div class='row'> <div class='p-2 col-md-3'> <button title='Deletes records of this task in all modules.' class='btn btn-danger btn-sm' onClick='deleteTask(${i})'><i  class='far fa-trash-alt'></i></button> <label> Ticket Title: ${data[i].task}</label></div><div class='p-2 col-md-3'><span class='badge bg bg-${urgencyColor}'>${LenghtOfTime(data[i].details.substring(data[i].details.indexOf(":") + 1))} Days until time is up.</span></div><div class='p-2 col-md-3'><span class='badge bg bg-${data[i].details.substring(0, data[i].details.indexOf(":"))}'>${data[i].details.substring(data[i].details.indexOf(":") + 1)} STATUS: ${tempStatus.toUpperCase()}</span></div><div  class='p-2 col-md-3'><h5>Task Status: ${tempStatus}</h5></div></div><div class='col-md-12' data-details='${i}' ><ul class='list-unstyled'><li><hr/><label>Ticket Details: </label><p>${taskDetails}</p></li><li>${shareBt}<div><i>If you want to share the budget, events and profiles select \"Build your own task list\". Then select  \"Download\" inside the \"Editing Panel\". </i></div></li></ul></div></div></li>`;

    }
    document.getElementById("groceryListTarget").innerHTML = groceryListHTML;
    [].forEach.call(document.querySelectorAll("[data-details]"), (e) => {
        e.classList.add("hide");

    });

    try {
        document.querySelector("[data-details='" + num + "']").classList.remove("hide");
    } catch (error) {
        console.log("Nothing selected yet: " + error);
    }


}

const filterList = () => {
    let searchFor = document.querySelector("[name='filter']").value.toLowerCase();
    [].forEach.call(document.querySelectorAll("[data-name]"), (e) => {
        if (e.dataset.name.toLowerCase().indexOf(searchFor) === -1) {
            e.classList.add("hide");
        } else {
            e.classList.remove("hide");
        }
    });

}

const editList = (num) => {


    if ((typeof num) === "string") {
        for (let i = 0; i < taskList.length; i++) {
            if (num === taskList[i].task) {
                num = i;
            }
        }
    }


    for (let i = 0; i < taskList.length; i++) {
        if (i === parseInt(num)) {
            if (taskList[i].finished === false) {
                taskList[i].finished = true;
                document.querySelector("[data-num='" + i + "']").setAttribute("data-finished", true);
                document.querySelector("[data-num='" + num + "']").classList.add("list-group-item-success");
                document.querySelector("[data-num='" + num + "']").classList.remove("list-group-item-danger");
            } else {
                taskList[i].finished = false;
                document.querySelector("[data-num='" + i + "']").setAttribute("data-finished", false);
                document.querySelector("[data-num='" + num + "']").classList.remove("list-group-item-success");
                document.querySelector("[data-num='" + num + "']").classList.add("list-group-item-danger");
            }
        }
    }
    localStorage.setItem("taskList", JSON.stringify(taskList));
    buildList(taskList, num);
    loadList(taskList);
    setTimeout(() => {
        window.location.href = "#ticket-" + num;
    })

}

///START CUSTOM TASK LIST OPTIONS
function toggleEdit(hideShow) {
    if (hideShow === "hide") {
        editModule = false;
        document.getElementById("buildingCustom").classList.add("hide");
        document.querySelector("button[data-editpanel='hide']").classList.add("hide");
        document.querySelector("button[data-editpanel='show']").classList.remove("hide");
    } else {
        editModule = true;
        document.querySelector("button[data-editpanel='hide']").classList.remove("hide");
        document.querySelector("button[data-editpanel='show']").classList.add("hide");
        document.getElementById("buildingCustom").classList.remove("hide");
    }
}



function loadList(data) {
    let customListHTML = "<option>Select Ticket</option>";
    document.getElementById("localList").innerHTML = "";
    let listCk = [];
    let temptaskList = data;

    for (let i = 0; i < temptaskList.length; i++) {
        if (listCk.indexOf(temptaskList[i]) === -1) {
            customListHTML = customListHTML + "<option value='" + i + "'>" + temptaskList[i].task + "</option>";
            listCk.push(temptaskList[i]);
        }
    }
    document.getElementById("localList").innerHTML = customListHTML;
    if (listCk.length === 0) {
        globalAlert("alert-danger", "There are no words loaded. Are you sure your data is good?");
        return false;
    }
}

function updateCRUD(update) {
    document.getElementById("updateBt").innerHTML = "Submit: " + update + " item.";
    [].forEach.call(document.querySelectorAll("[data-edit]"), function (e) {
        e.classList.remove("active");
    });
    document.querySelector("[data-edit='" + update + "']").classList.add("active");
    document.querySelector("textarea[name='taskDetails']").value = "";
    if (update === "add") {
        document.getElementById("localList").classList.add("hide");
        document.querySelector("input[name='updateWord']").value = ""
        document.querySelector("[name='updateDefinition']").selectedIndex = 0;

        document.querySelector("[name='startYear']").value = timeStamp().substring(0, 4);
        document.querySelector("[name='startMonth']").value = timeStamp().substring(5, 7);
        document.querySelector("[name='startDay']").value = timeStamp().substring(8, 10);

        document.querySelector("[name='taskYear']").value = timeStamp().substring(0, 4);
        document.querySelector("[name='taskMonth']").value = timeStamp().substring(5, 7);
        document.querySelector("[name='taskDay']").value = timeStamp().substring(8, 10);
        document.querySelector("input[name='updateWord']").setAttribute("placeholder", "Task/Item");
        document.querySelector("input[name='updateWord']").disabled = false;

    } else {
        document.getElementById("localList").classList.remove("hide");
        document.querySelector("input[name='updateWord']").setAttribute("placeholder", document.querySelector("#localList").value);
        document.querySelector("input[name='updateWord']").disabled = true;
    }

    CRUD = update;
}


function deleteTask(num) {
    let deletedTask = taskList[num].task;
    let tempList = [];
    for (let i = 0; i < taskList.length; i++) {
        if (i !== Number(num)) {
            tempList.push(taskList[i]);
        }
    }
    taskList = tempList;
    localStorage.setItem("taskList", JSON.stringify(taskList));
    buildList(taskList, 0);
    loadList(taskList);
    convertForCalendar("delete");
    runTimeline();

    if (localStorage.getItem("eventObj")) {
        let tempOriginal = JSON.parse(localStorage.getItem("eventObj"));
        let tempEventObj = [];

        for (let i = 0; i < tempOriginal.length; i++) {

            if (deletedTask !== tempOriginal[i].task) {
                tempEventObj.push(tempOriginal[i]);
            }

        }

        localStorage.setItem("eventObj", JSON.stringify(tempEventObj));
    }

    /*UPDATE GUEST DATA AS WELL*/

    if (localStorage.getItem("guestData")) {
        let guestData = JSON.parse(localStorage.getItem("guestData"));


        for (let i = 0; i < guestData.length; i++) {
            let tempGuestEvents = [];
            for (let j = 0; j < guestData[i].events.length; j++) {

                if (guestData[i].events[j].task !== deletedTask) {
                    tempGuestEvents.push(guestData[i].events[j]);
                }

            }
            guestData[i].events = tempGuestEvents;

        }

        localStorage.setItem("guestData", JSON.stringify(guestData));
    }



}

function updateCustom() {
    let taskList = [];
    Validate(["updateWord", "taskYear", "taskMonth", "taskDay", "startYear", "startMonth", "startDay"]);
    let detailsStr = "No Details";
    if (document.querySelector("textarea[name='taskDetails']").value !== "" && document.querySelector("textarea[name='taskDetails']").value !== undefined) {

        detailsStr = document.querySelector("textarea[name='taskDetails']").value;
    }
    let taskGoalYears = document.querySelector("[name='taskYear']").value;
    let taskGoalMonths = document.querySelector("[name='taskMonth']").value;
    let taskGoalDays = document.querySelector("[name='taskDay']").value;
    let targetDate = taskGoalMonths + "/" + taskGoalDays + "/" + taskGoalYears;
    let calendarTargetDate = taskGoalYears + "-" + taskGoalMonths + "-" + taskGoalDays;
    document.querySelector("input[name='updateWord']").classList.remove("error");
    let whichIndex = document.getElementById("localList").value;
    update = CRUD;
    let startDateStr = document.querySelector("[name=startYear]").value + "-" + document.querySelector("[name=startMonth]").value + "-" + document.querySelector("[name=startDay]").value;

    if (localStorage.getItem("taskList")) {
        //if (Array.isArray(taskList)) {
        taskList = JSON.parse(localStorage.getItem("taskList"));
        //}
    }


    if (update === "add") {
        let tempWordList = [];
        document.getElementById("localList").classList.add("hide");
        if (document.querySelector("input[name='updateWord']").value && document.querySelector("[name='updateDefinition']").value) {
            let newWord = document.querySelector("input[name='updateWord']").value.toLowerCase().trimEnd().trimStart();


            if (tempWordList.indexOf(newWord) === -1) {
                taskList = [...taskList, {
                    task: document.querySelector("input[name='updateWord']").value.toLowerCase().trimEnd().trimStart(),
                    taskStatus: document.querySelector("select[name='taskStatus']").value,
                    taskDetails: detailsStr,
                    details: document.querySelector("[name='updateDefinition']").value + ":" + targetDate, finished: false, startDate: startDateStr
                }];
                globalAlert("alert-success", newWord + " added.");
                newWord = "";
                document.querySelector("[name='updateDefinition']").value = "";
            } else {
                globalAlert("alert-danger", "This list already contains " + newWord + ".");
                return false;
            }
        } else {
            document.querySelector("input[name='updateWord']").classList.add("error");
            document.querySelector("[name='updateDefinition']").classList.add("error");
            globalAlert("alert-danger", "We are missing something.");
            return false;
        }
    }

    if (update === "edit") {
        if (document.querySelector("input[name='updateWord']").value && document.querySelector("[name='updateDefinition']").value) {
            let editWord = document.querySelector("input[name='updateWord']").value.toLowerCase();


            /*START UPDATE TIMECLOCK NAMES
            let initialWord = document.getElementById("localList").value;
            let keyListArr = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                keyListArr.push(key);

            }

            for (let i = 0; i < keyListArr.length; i++) {

                if (keyListArr[i].indexOf(taskList[initialWord].task) !== -1) {

                    localStorage.setItem(keyListArr[i].substring(0, keyListArr[i].indexOf(":") + 1) + editWord + ":timeClock", localStorage.getItem(keyListArr[i]));

                    localStorage.removeItem(keyListArr[i]);

                }

            }

             END TIMECLOCK NAMES*/







            for (let i = 0; i < taskList.length; i++) {
                let tempStatus = "open";
                if (taskList[i].taskStatus === undefined) {
                    taskList[i].taskStatus === tempStatus;
                } else {
                    taskList[i].taskStatus === document.querySelector("select[name='taskStatus']").value;
                }
                if (i === Number(whichIndex)) {
                    taskList[i] = {
                        task: document.querySelector("input[name='updateWord']").value.toLowerCase().trimEnd().trimStart(),
                        taskStatus: document.querySelector("select[name='taskStatus']").value,
                        taskDetails: document.querySelector("textarea[name='taskDetails']").value,
                        details: document.querySelector("[name='updateDefinition']").value + ":" + targetDate, finished: document.querySelector("[data-finished]").getAttribute("data-finished"),
                        startDate: startDateStr
                    };
                }

                if (localStorage.getItem("eventObj")) {
                    let tempEventObj = JSON.parse(localStorage.getItem("eventObj"));
                    let priority = "Standard Priority";

                    if (taskList[i].details.indexOf("warning") !== -1) {
                        priority = "Elevated Priority";
                    }


                    if (taskList[i].details.indexOf("danger") !== -1) {
                        priority = "High Priority";
                    }
                    for (j = 0; j < tempEventObj.length; j++) {
                        if (taskList[i].task === tempEventObj[j].task) {
                            tempEventObj[j].startDate = taskList[i].startDate;
                            tempEventObj[j].taskDetails = priority + " - Start: " + taskList[i].startDate + " - End: " + taskList[i].details.substring((taskList[i].details.indexOf(":") + 1), taskList[i].details.length).replaceAll("/", "-") + " - Status: " + taskList[i].taskStatus + " - Notes: " + taskList[i].taskDetails;
                        }
                    }

                    localStorage.setItem("eventObj", JSON.stringify(tempEventObj));

                }
            }
            globalAlert("alert-success", editWord + " edited.");
        } else {
            document.querySelector("input[name='updateWord']").classList.add("error");
            document.querySelector("[name='updateDefinition']").classList.add("error");
            globalAlert("alert-danger", "We are missing something.");
            return false;
        }
    }
    if (update === "delete") {
        deleteTask(whichIndex);
        return false;
    }
    localStorage.setItem("taskList", JSON.stringify(taskList));
    //console.log("JSON.stringify(taskList): " + JSON.stringify(taskList))
    buildList(taskList, 0);
    loadList(taskList);
    runTimeline();
    document.querySelector("input[name='updateWord']").value = "";
    document.querySelector("[name='updateDefinition']").selectedIndex = 0;
    document.querySelector("select[name='taskStatus']").value = "open";
    document.querySelector("[name='taskDetails']").value = "";
    for (let i = 0; i < taskList.length; i++) {
        calendarData.push({ title: taskList[i].task, start: startDateStr, end: calendarTargetDate });
    }

    convertForCalendar("update");
    return false;
}

function downloadData() {
    let tempData = [];
    if (localStorage.getItem("taskList")) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: [], timeClock: [], budget: [], profiles: [], amountList: [] };
    }



    if (localStorage.getItem("invoices")) {
        //  tempData = [...tempData, { invoices: JSON.parse(localStorage.getItem("invoices")) }];
        // tempData.push({ invoices: JSON.parse(localStorage.getItem("invoices")) });
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: [], budget: [], profiles: [], amountList: [] };

    }
    // console.log("JSON.stringify(savedHours): " + JSON.stringify(savedHours));
    if (savedHours.length > 0) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: savedHours, budget: [], profiles: [], amountList: [] };
    }
    let tempBudget = [];

    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);

        //  console.log("key: " + key);
        if (key.indexOf(":BUDGET:") !== -1) {
            try {
                tempBudget = [...tempBudget, ...JSON.parse(localStorage.getItem(key))]
            } catch (error) {
                tempBudget = JSON.parse(localStorage.getItem(key));
            }


        }

    }
    // console.log("tempData: " + JSON.stringify(tempData));
    if (tempBudget.length > 0) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: savedHours, budget: tempBudget, profiles: [], amountList: [] };
    }

    if (localStorage.getItem("guestData")) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: savedHours, budget: tempBudget, profiles: JSON.parse(localStorage.getItem("guestData")), amountList: [] };
    }

    if (localStorage.getItem("amountList")) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: savedHours, budget: tempBudget, profiles: JSON.parse(localStorage.getItem("guestData")), amountList: JSON.parse(localStorage.getItem("amountList")) };
    }



    if (localStorage.getItem("eventObj")) {
        tempData = { taskList: JSON.parse(localStorage.getItem("taskList")), invoices: JSON.parse(localStorage.getItem("invoices")), timeClock: savedHours, budget: tempBudget, profiles: JSON.parse(localStorage.getItem("guestData")), amountList: JSON.parse(localStorage.getItem("amountList")), eventObj: JSON.parse(localStorage.getItem("eventObj")) };
    }




    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(tempData, null, 2)], {
        type: 'application/json'
    }));
    a.setAttribute("download", "taskList.json");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}
//START FILE READER
const fileReader = new FileReader();
let file;
function handleOnChange(event) {
    if (event.target.files[0]) {
        file = event.target.files[0];

        document.querySelector("#fileUpload").classList.remove("hide");
        document.querySelector("#fileMerge").classList.remove("hide");
        globalAlert("alert-warning", `File selected. Now, Select between \"updoading new data\", or merging with your current data.`);
    } else {
        document.querySelector("#fileUpload").classList.add("hide");
        document.querySelector("#fileMerge").classList.add("hide");
    }
};



function handleOnSubmit(event, type, merge) {
    event.preventDefault();
    if (merge === "default") {
        localStorage.setItem("taskList", "");
    }
    if (file) {
        fileReader.onload = function (event) {
            const tempObj = event.target.result;
            let tempTasks = JSON.parse(tempObj);


            let currentlyStored = [];
            let invoiceList = [];

            try {
                if (localStorage.getItem("invoices")) {
                    currentlyStored = JSON.parse(localStorage.getItem("invoices"));
                    for (let i = 0; i < currentlyStored.length; i++) {
                        invoiceList.push(currentlyStored[i].timestampEmail);

                    }
                }


            } catch (error) {
                console.log("No invoice yet: " + error);

            }
            // console.log("invoiceList: " + invoiceList);
            try {

                for (let i = 0; i < tempTasks.invoices.length; i++) {
                    if (invoiceList.indexOf(tempTasks.invoices[i].timestampEmail) === -1) {
                        currentlyStored.push(tempTasks.invoices[i]);
                        // console.log("we pushed: " + tempTasks.invoices[i].timestampEmail);
                    }

                }

            } catch (error) {

            }
            localStorage.setItem("invoices", JSON.stringify(currentlyStored));
            try {

                let timeClockKeysArr = [];
                for (let i = 0; i < tempTasks.timeClock.length; i++) {
                    timeClockKeysArr.push(Object.keys(tempTasks.timeClock[i]));
                }
                // console.log("timeClockKeysArr.length: " + timeClockKeysArr.length);
                // console.log("timeClockKeysArr: " + timeClockKeysArr);
                for (let i = 0; i < tempTasks.timeClock.length; i++) {
                    let timeClockId = timeClockKeysArr[i];

                    // console.log("Saving each key to local storage - timeClockKeysArr[i]: " + timeClockKeysArr[i])
                    localStorage.setItem(timeClockKeysArr[i], JSON.stringify(tempTasks.timeClock[i][timeClockId]));
                }
            } catch (error) {
                console.log("NO TIME ERROR: " + error);
            }




            /*try {
 
                 console.log("JSON.stringify(tempTasks.budget): " + JSON.stringify(tempTasks.budget))
 
                  for (let i = 0; i < tempTasks.budget.length; i++) {
                      if (key.indexOf(":BUDGET:") !== -1) {
 
                          if (keyListArr.indexOf(key) === -1) {
                                 localStorage.setItem(key,) [key]: JSON.parse(localStorage.getItem(key)) });
                         
                          }
 
 
                      }
  
                  }
 
             } catch (error) {
                 console.log("no budget yet: " + error)
             }*/
            //  console.log("type: " + type + " - merge: " + merge);

            if (type === "json") {
                //   console.log("WE GO PAST type: " + type);
                if (merge === "default") {/*start upload not merge here*/



                    if (tempTasks.profiles) {
                        localStorage.setItem("guestData", JSON.stringify(tempTasks.profiles));


                    }



                    if (tempTasks.amountList) {
                        localStorage.setItem("amountList", JSON.stringify(tempTasks.amountList));
                    }


                    let currentTasksList = [];
                    let taskObj = []

                    try {


                        for (let i = 0; i < tempTasks.budget.length; i++) {
                            //"2025-01-291738182507452:aaron@web-presence.biz:default",

                            let tempTitle = tempTasks.budget[i].itemId.substring(tempTasks.budget[i].itemId.lastIndexOf(":") + 1, tempTasks.budget[i].itemId.length);
                            let tempEmail = tempTasks.budget[i].itemId.substring(tempTasks.budget[i].itemId.indexOf(":") + 1, tempTasks.budget[i].itemId.lastIndexOf(":"));
                            let tempTaskId = tempEmail + ":BUDGET:" + tempTitle;



                            if (localStorage.getItem(tempTaskId)) {
                                let tempObj = JSON.parse(localStorage.getItem(tempTaskId));
                                let iterableObj = [];
                                // tempObj = [...tempObj, tempTasks.budget[i]];
                                if (tempObj.length === undefined) {
                                    iterableObj.push(tempObj);
                                    tempObj = iterableObj;
                                    // console.log("we are trying to BUILD NEW " + tempTaskId);
                                } else {
                                    tempObj = [...tempObj, tempTasks.budget[i]];
                                    // console.log("we are trying to add to exising " + tempTaskId);
                                }
                                localStorage.setItem(tempTaskId, JSON.stringify(tempObj));

                            } else {
                                localStorage.setItem(tempTaskId, JSON.stringify(tempTasks.budget[i]));
                            }
                        }



                    } catch (error) {
                        console.log("no budget data: " + error);
                    }

                    try {

                        for (let i = 0; i < JSON.parse(localStorage.getItem("taskList")).length; i++) {
                            currentTasksList.push(JSON.parse(localStorage.getItem("taskList"))[i].task);
                            taskObj.push(JSON.parse(localStorage.getItem("taskList"))[i]);
                        }
                    } catch (error) {
                        console.log("no task yet: " + error);
                    }

                    for (let i = 0; i < tempTasks.taskList.length; i++) {
                        if (currentTasksList.indexOf(tempTasks.taskList[i].task) === -1) {
                            taskObj.push(tempTasks.taskList[i]);
                        }
                    }


                    buildList(taskObj, 0);
                    loadList(taskObj);
                    localStorage.setItem("taskList", JSON.stringify(taskObj));
                    convertForCalendar("merge");
                    runTimeline();


                    /*save eventObj************************************/

                    try {

                        if (tempTasks.eventObj) {
                            localStorage.setItem("eventObj", JSON.stringify(tempTasks.eventObj));
                        }

                    } catch (error) {

                        console.log("No events were in the data: " + error);

                    }
                } else {   /*START MERGE OPTION*/
                    console.log("MERGING: " + merge);

                    let tempTasksObj = [];



                    try {

                        if (localStorage.getItem("guestData")) {
                            let emailList = []
                            let localGuestData = JSON.parse(localStorage.getItem("guestData"));
                            for (let i = 0; i < localGuestData.length; i++) {
                                emailList.push(localGuestData[i].email);
                            }
                            console.log("emailList: " + emailList);
                            for (let i = 0; i < tempTasks.profiles.length; i++) {
                                if (emailList.indexOf(tempTasks.profiles[i].email) === -1) {
                                    localGuestData.push(tempTasks.profiles[i]);
                                    console.log("Merging JSON.stringify(tempTasks.profiles[i]): " + JSON.stringify(tempTasks.profiles[i]));
                                }
                            }

                            localStorage.setItem("guestData", JSON.stringify(localGuestData));

                        }

                    } catch (error) {
                        console.log("guestDatat did not merge Error: " + error);
                        localStorage.setItem("guestData", JSON.stringify(tempTasks.profiles))

                    }



                    try {/*Start merge tasklist*/
                        if (localStorage.getItem("taskList")) {


                            let localTaskList = JSON.parse(localStorage.getItem("taskList"));
                            let localTasks = []

                            for (let i = 0; i < localTaskList.length; i++) {
                                //   console.log(" localTaskList[i].task: " + localTaskList[i].task);
                                if (localTasks.indexOf(localTaskList[i].task) === -1) {
                                    localTasks.push(localTaskList[i].task);
                                    tempTasksObj.push(localTaskList[i]);

                                }

                            }

                            for (let i = 0; i < tempTasks.taskList.length; i++) {
                                //  console.log("tempTasks.taskList[i].task: " + tempTasks.taskList[i].task);
                                if (localTasks.indexOf(tempTasks.taskList[i].task) === -1) {
                                    tempTasksObj.push(tempTasks.taskList[i]);
                                }
                            }
                            localStorage.setItem("taskList", JSON.stringify(tempTasksObj))
                        }
                        //tempTasksObj = [...JSON.parse(localStorage.getItem("taskList")), ...tempTasks.taskList];


                    } catch (error) {
                        console.log("Error: " + error);
                        localStorage.setItem("taskList", JSON.stringify(tempTasks.taskList))
                        //  console.log(" JSON.stringify(tempTasksObj): " + JSON.stringify(tempTasksObj));
                        /* tempTasksObj.push(JSON.parse(localStorage.getItem("taskList")));
                         if (tempTasksObj.length > 0) {
                             tempTasksObj = [...tempTasksObj, ...tempTasks.taskList];
     
                         } else {
                             tempTasksObj = tempTasks.taskList;
     
                         }*/

                    }
                    //  localStorage.setItem("taskList", JSON.stringify(tempTasksObj));

                    /*END MERGE TASK LIST*/


                    /*START HOURS MERGED */

                    try {

                        let timesIn = [];

                        for (let i = 0; i < localStorage.length; i++) {



                            const localKey = localStorage.key(i);

                            //aaron@web-presence.biz:merge hours json:timeClock

                            //for (let i = j; j < tempTasks.timeClock.length; i++) {  
                            // 

                            //for (const key in tempTasks.timeClock) {
                            /* for (const [key, value] of Object.entries(tempTasks.timeClock)) {
                                 console.log("key: " + key + " - localKey: " + localKey);
                                 if (key === localKey) {
                                     let currentHrs = JSON.parse(localStorage.getItem(localKey));
                                     for (let j = 0; j < currentHrs.length; j++) {
                                         timesIn.push(currentHrs[j].timeIn)
 
                                     }
                                     for (let j = 0; j < tempTasks.timeClock.length; j++) {
                                         if (timesIn.indexOf(tempTasks.timeClock[j].timeIn) === -1) {
                                             currentHrs.push(tempTasks.timeClock[j]);
                                         }
                                     }
                                     localStorage.setItem(localKey, JSON.stringify(currentHrs));
                                 } else {
                                     console.log("we just replace the hours key: " + key)
                                     localStorage.setItem(key, JSON.stringify(value))
                                 }
 
                             }*/
                        }
                        /* for (let j = 0; j < tempTaskList.length; j++) {
                             const key = localStorage.key(i);
             
             
                             if (key.indexOf(":timeClock") !== -1) {
             
                                 if (keyListArr.indexOf(key) === -1) {
                                     savedHours.push({ [key]: JSON.parse(localStorage.getItem(key)) });
                                     keyListArr.push(key);
                                 }
             
             
                             }
             
                         }*/




                    } catch (error) {
                        console.log("error: " + error);

                    }



                    /*END HOURS MERGED*/

                    let tempAmountList = [];

                    if (localStorage.getItem("amountList")) {

                        tempAmountList = JSON.parse(localStorage.getItem("amountList"));
                        tempAmountList = [...tempAmountList, ...tempTasks.amountList];
                        localStorage.setItem("amountList", JSON.stringify(tempAmountList));

                    } else {
                        localStorage.setItem("amountList", JSON.stringify(tempTasks.amountList));
                    }




                    /*start invoices merge*/

                    let currentInvoices = [];
                    let invoiceDomains = [];
                    if (localStorage.getItem("invoices")) {
                        currentInvoices = JSON.parse(localStorage.getItem("invoices"));


                        try {
                            for (let i = 0; i < currentInvoices.length; i++) {
                                if (invoiceDomains.indexOf(currentInvoices[i].domain) === -1) {
                                    invoiceDomains.push(currentInvoices[i].domain);
                                }
                            }

                            for (let i = 0; i < tempTasks.invoices.length; i++) {
                                if (invoiceDomains.indexOf(tempTasks.invoices[i].domain) === -1) {
                                    currentInvoices.push(tempTasks.invoices[i])
                                }
                            }

                            localStorage.setItem("invoices", JSON.stringify(currentInvoices));
                        } catch (error) {
                            console.log("no invoices yet: " + error);
                            currentInvoices = [];
                        };

                    }

                    /*end invoices merge*/




                    buildList(tempTasksObj, 0);
                    loadList(tempTasksObj);
                    runTimeline();
                    // let tempBudget=JSON.parse(localStorage.getItem());
                    /*  for (let i = 0; i < tempTasks.budget.length; i++) {
                          let tempTitle = tempTasks.budget[i].itemId.substring(tempTasks.budget[i].itemId.lastIndexOf(":") + 1, tempTasks.budget[i].itemId.length);
                          if (localStorage.getItem(tempTitle) !== null) {
                              console.log("We have it: " + tempTitle)
                              let merge = JSON.parse(localStorage.getItem(tempTitle));
                              let iterableObj = [];
                              if (merge.length === undefined) {
                                  iterableObj.push(merge);
                                  merge = iterableObj;
                              }
                              merge.push(tempTasks.budget[i]);
                              merge = JSON.stringify(merge);
                              localStorage.setItem(tempTitle, merge);
                          } else {
                              localStorage.setItem(tempTitle, tempTasks.budget[i]);
                          }
     
                      }*/
                    try {
                        let tempBugetObjArr = [];
                        //   console.log(" JSON.stringify(tempTasks.budget): " + JSON.stringify(tempTasks.budget))
                        for (let i = 0; i < tempTasks.budget.length; i++) {
                            //"2025-01-291738182507452:aaron@web-presence.biz:default",

                            let tempTitle = tempTasks.budget[i].itemId.substring(tempTasks.budget[i].itemId.lastIndexOf(":") + 1, tempTasks.budget[i].itemId.length);
                            let tempEmail = tempTasks.budget[i].itemId.substring(tempTasks.budget[i].itemId.indexOf(":") + 1, tempTasks.budget[i].itemId.lastIndexOf(":"));
                            let tempTaskId = tempEmail + ":BUDGET:" + tempTitle;



                            if (localStorage.getItem(tempTaskId)) {
                                console.log("SAVE TO EXISTING tempTaskId: " + tempTaskId)
                                let tempObj = JSON.parse(localStorage.getItem(tempTaskId));
                                let iterableObj = [];
                                // tempObj = [...tempObj, tempTasks.budget[i]];
                                if (tempObj.length === undefined) {
                                    iterableObj.push(tempObj);
                                    tempObj = iterableObj;
                                    console.log("we are trying to BUILD NEW " + tempTaskId);
                                } else {

                                    let idNames = [];
                                    for (let i = 0; i < tempObj.length; i++) {
                                        idNames.push(tempObj[i].itemId + tempObj[i].itemName);
                                    }
                                    console.log("idNames: " + idNames);
                                    for (let i = 0; i < tempTasks.budget.length; i++) {
                                        if (idNames.indexOf(tempTasks.budget[i].itemId) !== -1 && idNames.indexOf(tempTasks.budget[i].itemName) === -1) {
                                            console.log("idNames did not have: " + tempTasks.budget[i].itemId + tempTasks.budget[i].itemName);
                                            tempObj.push(tempTasks.budget[i])
                                        }
                                    }


                                    //  tempObj = [...tempObj, tempTasks.budget[i]];
                                    console.log("we are trying to add to exising " + tempTaskId);
                                }
                                localStorage.setItem(tempTaskId, JSON.stringify(tempObj));

                            } else {
                                console.log("THERE WAS NO tempTaskId: " + tempTaskId + " - WE ARE SAVING IT NEW")
                                localStorage.setItem(tempTaskId, JSON.stringify(tempTasks.budget[i]));
                            }
                        }




                    } catch (error) {
                        console.log("no budget data: " + error);
                    }
                    convertForCalendar("upload");

                    /*save eventObj************************************/

                    try {

                        if (tempTasks.eventObj && localStorage.getItem("eventObj")) {

                            let filteredEvents = [];
                            let currentList = JSON.parse(localStorage.getItem("eventObj"));



                            for (let j = 0; j < currentList.length; j++) {

                                filteredEvents.push(currentList[j].task);

                            }

                            for (let i = 0; i < tempTasks.eventObj.length; i++) {
                                if (filteredEvents.indexOf(tempTasks.eventObj[i].task) === -1) {
                                    currentList.push(tempTasks.eventObj[i]);
                                }

                            }

                            localStorage.setItem("eventObj", JSON.stringify(currentList));
                        }

                    } catch (error) {

                        console.log("No events were in the data: " + error);

                    }
                }
            }


            else {
                console.log("That wasn't json.")
            }
        };
        fileReader.readAsText(file);
    }
    document.querySelector("input[type='file']").value = "";
    document.querySelector("#fileUpload").classList.add("hide");
    document.querySelector("#fileMerge").classList.add("hide");
    toggleEdit();



    globalAlert("alert-success", "Your file was uploaded. The next word should be one you uploaded.");


};
convertForCalendar("onLoad");


/*onload grab all timeclock matches*/

if (localStorage.getItem("taskList")) {
    tempTaskList = JSON.parse(localStorage.getItem("taskList"));
}

//console.log("JSON.stringify(tempTaskList): " + JSON.stringify(tempTaskList) + " - localStorage.length: " + localStorage.length)

/*
if (localStorage.getItem("taskList")) {
    for (let i = 0; i < localStorage.length; i++) {
        for (let j = 0; j < tempTaskList.length; j++) {
            const key = localStorage.key(i);

            console.log("localStorage.key(i): " + localStorage.key(i))
            if (key.indexOf(":timeClock") !== -1) {
                let exisitngHrs = JSON.parse(localStorage.getItem(localStorage.key(i)));
                if (keyListArr.indexOf(key) === -1) {
                    savedHours.push({ [localStorage.key(i)]: exisitngHrs });
                    keyListArr.push(key);
                }


            }

        }

    }
}
for (let i = 0; i < savedHours.length; i++) {
    localStorage.setItem(keyListArr[i], JSON.stringify(savedHours[i].keyListArr[i].keyListArr[0]));
}*/






function goTo(where) {
    window.location.href = "#" + where;
    if (where === "calendar") {
        document.querySelector("[data-button='calendar']").classList.add("active");
        document.querySelector("[data-button='timeline']").classList.remove("active");
    }
    if (where === "timeline") {
        document.querySelector("[data-button='calendar']").classList.remove("active");
        document.querySelector("[data-button='timeline']").classList.add("active");
    }

}
try {
    document.querySelector("[data-details='0']").classList.remove("hide");
} catch (error) {
    console.log("No items yet: " + error);
}





const runTimeline = () => {
    let colorList = ["#008FFB", "#775DD0", "#FEB019", "#FF4560", "#50E2F2", "#262118"];
    let tempTaskList = [{
        "task": "example task", "taskStatus": "open", "taskDetails": "This task is generated because there are no tasks built yet. This is an example to help new users guide their way to success with the Task-Master. Select \"Build your own task list\" and add a new task to automatically delete this example.",
        "details": "info:" + TodayFormatStamp().substring(0, 2) + "/28/" + TodayFormatStamp().substring(6, 10), "finished": false, "startDate": timeStamp()
    }];;




    console.log("localStorage.getItem('taskList'): " + localStorage.getItem("taskList"));
    if (localStorage.getItem("taskList")) {

        tempTaskList = JSON.parse(localStorage.getItem("taskList"));
        console.log("JSON.stringify(tempTaskList): " + JSON.stringify(tempTaskList));
    }
    if (localStorage.getItem("taskList") === "[]") {
        localStorage.removeItem("taskList")

    }

    document.querySelector("#chart").innerHTML = "<div class='loader'></div>";

    let removeExample = [];
    if (tempTaskList[0].task !== "example task") {
        options.series[0].data = [];
        document.querySelector("#chart").innerHTML = "";
        /* for (let i = 0; i < tempTaskList.length.length; i++) {
            if (tempTaskList[0].task !== "example task") {
                removeExample.push(tempTaskList[i])
            }

        }
        tempTaskList = removeExample;
        console.log("tempTaskList[0].task " + tempTaskList[0].task + " - was weeded out");*/

    }


    let tempNames = [];

    for (let i = 0; i < tempTaskList.length; i++) {
        if (tempNames.indexOf(tempTaskList[i].task) === -1) {


            let tempStartDate = timeStamp();
            try {
                if (tempTaskList[i].startDate) {
                    tempStartDate = tempTaskList[i].startDate;
                }
            } catch (error) {
                console.log("There was no start date: " + error);
            }

            console.log("JSON.stringify(tempTaskList[i]: " + JSON.stringify(tempTaskList[i]));
            let tempEndYr = tempTaskList[i].details.substring(tempTaskList[i].details.length - 4, tempTaskList[i].details.length);
            let tempEndDy = tempTaskList[i].details.substring(tempTaskList[i].details.indexOf(":") + 4, tempTaskList[i].details.indexOf(":") + 6);
            let tempEndMo = tempTaskList[i].details.substring(tempTaskList[i].details.indexOf(":") + 1, tempTaskList[i].details.indexOf(":") + 3);
            let tempEndStr = tempEndYr + "-" + tempEndMo + "-" + tempEndDy;
            options.series[0].data = [...options.series[0].data, {//'2019-03-12'
                x: tempTaskList[i].task, y: [new Date(tempStartDate).getTime(),
                new Date(tempEndStr).getTime()],
                fillColor: colorList[Math.floor(Math.random() * colorList.length)]
            }];
            document.querySelector("#chart").innerHTML = "";

            var chart = new ApexCharts(document.querySelector("#chart"), options);
            chart.render();
            tempNames.push(tempTaskList[i].task);




        }



    }
    return false;


}




runTimeline();

