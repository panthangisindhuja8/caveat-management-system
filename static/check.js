// static/js/check.js

// ================= LOAD COURTS =================
function loadCourts(district){

    let courtDropdown =
        document.getElementById("court_name");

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

        console.error("Court Error:", err);

    });
}


// ================= CHECK CAVEAT =================
function checkCaveat(){

    let payload = {

        caveat_category:
            document.getElementById("caveat_category").value,

        district:
            document.getElementById("district").value,

        court_name:
            document.getElementById("court_name").value,

        case_type:
            document.getElementById("case_type").value,

        case_no:
            document.getElementById("case_no").value,

        case_year:
            document.getElementById("case_year").value,

        // caveator_name:
        //     document.getElementById("caveator_name").value

    };


    fetch("/search_caveat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)

    })

    .then(res => res.json())

    .then(data => {

        if(data.found){

            let r = data.data;


            document.getElementById("resultSection")
                .style.display = "block";

            document.getElementById("notFound")
                .innerText = "";

            document.getElementById("r_category")
            .innerText = r.caveat_category;


            

            document.getElementById("r_no")
                .innerText = r.caveat_no;

            document.getElementById("r_year")
                .innerText = r.year;

            document.getElementById("r_date").innerText =new Date(r.caveat_date).toLocaleDateString('en-GB');

            document.getElementById("r_district")
                .innerText = r.district;

            document.getElementById("r_court")
                .innerText = r.court_name;

            document.getElementById("r_type")
                .innerText = r.case_type;

            document.getElementById("r_case_no")
                .innerText = r.case_no;

            document.getElementById("r_case_year")
                .innerText = r.case_year;

            document.getElementById("r_name")
                .innerText = r.caveator_name;

            document.getElementById("r_bar")
                .innerText = r.barcode;

            document.getElementById("r_adv")
                .innerText = r.adv_name;


        }

        else {

            document.getElementById("resultSection")
                .style.display = "none";

            document.getElementById("notFound")
                .innerText = "No Caveat Found ❌";

        }

    })

    .catch(err => {

        console.error("Search Error:", err);

        alert("Server Error ❌");

    });

}


// ================= GO BACK =================
function goBack(){

    window.location.href = "/";

}