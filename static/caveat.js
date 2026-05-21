// static/js/caveat.js

// ================= LOAD COURTS =================
function loadCourts(district){

    let courtDropdown = document.getElementById("court_name");

    // RESET
    courtDropdown.innerHTML =
        "<option value=''>Select Court</option>";

    if(!district){
        return;
    }

    fetch("/get_courts/" + district)

    .then(res => res.json())

    .then(data => {

        data.forEach(court => {

            let option = document.createElement("option");

            option.value = court;
            option.textContent = court;

            courtDropdown.appendChild(option);

        });

    })

    .catch(err => {
        console.error("Court Load Error:", err);
    });
}


// ================= GET ADVOCATE =================
function getAdv(barcode){

    if(!barcode){

        document.getElementById("adv_name").value = "";
        return;
    }

    fetch("/get_adv/" + barcode)

    .then(res => res.json())

    .then(data => {

        if(data.found){

            document.getElementById("adv_name").value =
                data.adv_name;

        } else {

            document.getElementById("adv_name").value =
                "Not Found";

        }

    })

    .catch(err => {

        console.error("Advocate Fetch Error:", err);

    });
}



// function saveCaveat(){

//     let data = new FormData();

//     // DO NOT SEND caveat_no & year
//     // Backend generates them automatically

//     data.append(
//     "caveat_date",
//     document.getElementById("caveat_date").value
//     );

//     data.append(
//         "district",
//         document.getElementById("district").value
//     );

//     data.append(
//         "court_name",
//         document.getElementById("court_name").value
//     );

//     data.append(
//         "case_type",
//         document.getElementById("case_type").value
//     );

//     data.append(
//         "case_no",
//         document.getElementById("case_no").value
//     );

//     data.append(
//         "case_year",
//         document.getElementById("case_year").value
//     );

//     data.append(
//         "barcode",
//         document.getElementById("barcode").value
//     );

//     data.append(
//         "caveator_name",
//         document.getElementById("caveator_name").value
//     );

//     fetch("/save_caveat", {

//         method: "POST",
//         body: data

//     })

//     .then(res => res.json())

//     .then(data => {

//         if(data.success){

//             alert("Caveat Saved Successfully ✅");

//             // SHOW GENERATED VALUES
//             document.getElementById("caveat_no").value =
//                 data.caveat_no;

//             document.getElementById("year").value =
//                 data.year;

//         }

//         else {

//             alert(data.error || "Save Failed ❌");

//         }

//     })

//     .catch(err => {

//         console.error("Save Error:", err);

//         alert("Server Error ❌");

//     });
// }

// function newEntry(){

//     // CLEAR FORM FIELDS

//     document.getElementById("district").value = "";

//     document.getElementById("court_name").innerHTML =
//         "<option value=''>Select Court</option>";

//     document.getElementById("case_type").value = "";

//     document.getElementById("case_no").value = "";

//     document.getElementById("case_year").value = "";

//     document.getElementById("barcode").value = "";

//     document.getElementById("adv_name").value = "";

//     document.getElementById("caveator_name").value = "";

//     // CLEAR GENERATED NUMBER

//     document.getElementById("caveat_no").value = "";

//     document.getElementById("year").value = "";

// }


function saveCaveat(){

    // GET VALUES

    let category =
        document.getElementById("caveat_category").value;

    let caveat_date =
        document.getElementById("caveat_date").value;

    let district =
        document.getElementById("district").value;

    let court_name =
        document.getElementById("court_name").value;

    let case_type =
        document.getElementById("case_type").value;

    let case_no =
        document.getElementById("case_no").value.trim();

    let case_year =
        document.getElementById("case_year").value.trim();

    let barcode =
        document.getElementById("barcode").value.trim();

    let caveator_name =
        document.getElementById("caveator_name").value.trim();


    // VALIDATION

    if(category === ""){

        alert("Select Caveat Category ❌");

        return;
    }

    if(caveat_date === ""){

        alert("Select Caveat Date ❌");

        return;
    }

    if(district === ""){

        alert("Select District ❌");

        return;
    }

    if(court_name === ""){

        alert("Select Court Name ❌");

        return;
    }

    if(case_type === ""){

        alert("Select Case Type ❌");

        return;
    }

    if(case_no === ""){

        alert("Enter Case Number ❌");

        return;
    }

    if(case_year === ""){

        alert("Enter Case Year ❌");

        return;
    }

    if(caveator_name === ""){

        alert("Enter Caveator Name ❌");

        return;
    }


    let data = new FormData();

    // AUTO GENERATED IN BACKEND

    data.append(
        "caveat_category",
        category
    );

    data.append(
        "caveat_date",
        caveat_date
    );

    data.append(
        "district",
        district
    );

    data.append(
        "court_name",
        court_name
    );

    data.append(
        "case_type",
        case_type
    );

    data.append(
        "case_no",
        case_no
    );

    data.append(
        "case_year",
        case_year
    );

    data.append(
        "barcode",
        barcode
    );

    data.append(
        "caveator_name",
        caveator_name
    );


    fetch("/save_caveat", {

        method: "POST",
        body: data

    })

    .then(res => res.json())

    .then(data => {

        if(data.success){

            alert("Caveat Saved Successfully ✅");


            // SHOW GENERATED VALUES

            document.getElementById("caveat_no").value =
                data.caveat_no;

            document.getElementById("year").value =
                data.year;

        }
        else {

            alert(data.error || "Save Failed ❌");

        }

    })

    .catch(err => {

        console.error("Save Error:", err);

        alert("Server Error ❌");

    });
}



function newEntry(){

    // CLEAR CATEGORY

    document.getElementById("caveat_category").value = "";


    // CLEAR DATE

    document.getElementById("caveat_date").value = "";


    // CLEAR DISTRICT

    document.getElementById("district").value = "";


    // RESET COURT DROPDOWN

    document.getElementById("court_name").innerHTML =

        "<option value=''>Select Court</option>";


    // CLEAR CASE DETAILS

    document.getElementById("case_type").value = "";

    document.getElementById("case_no").value = "";

    document.getElementById("case_year").value = "";


    // CLEAR ADVOCATE DETAILS

    document.getElementById("barcode").value = "";

    document.getElementById("adv_name").value = "";


    // CLEAR CAVEATOR

    document.getElementById("caveator_name").value = "";


    // CLEAR GENERATED VALUES

    document.getElementById("caveat_no").value = "";

    document.getElementById("year").value = "";


    // FOCUS FIRST FIELD

    document.getElementById("caveat_category").focus();
}

function goCheck(){

    window.location.href = "/check";

}