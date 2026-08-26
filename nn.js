
/* =========================================================
   PAGE: dashboard.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'dashboard') {
        return;
    }



/* =====================================================
   TABLE CONFIG
===================================================== */

const tableConfig = {
    task: {
        tableId: "todayTaskTable",
        searchFieldId: "taskSearchField",
        searchInputId: "taskSearch",
        sortPrefix: "task-sort-"
    },
    all: {
        tableId: "caseTable",
        searchFieldId: "searchField",
        searchInputId: "caseSearch",
        sortPrefix: "sort-"
    }
};

const sortStates = {
    task: {
        column: null,
        direction: null
    },
    all: {
        column: null,
        direction: null
    }
};


/* =====================================================
   CHANGE SEARCH FIELD
===================================================== */

function changeSearchField(tableType) {

    const config = tableConfig[tableType];

    const field =
        document.getElementById(
            config.searchFieldId
        ).value;

    const input =
        document.getElementById(
            config.searchInputId
        );

    input.value = "";

    switch (field) {

        case "customerNo":
            input.placeholder =
                "Search Customer No...";
            break;

        case "customerName":
            input.placeholder =
                "Search Customer Name...";
            break;

        case "status":
            input.placeholder =
                "Search Status...";
            break;

        case "owner":
            input.placeholder =
                "Search Owner...";
            break;

        case "registerDate":
            input.placeholder =
                "Search Register Date...";
            break;
    }

    filterTable(tableType);

}


/* =====================================================
   FILTER TABLE
===================================================== */

function filterTable(tableType) {

    const config = tableConfig[tableType];

    const field =
        document.getElementById(
            config.searchFieldId
        ).value;

    const searchText =
        document.getElementById(
            config.searchInputId
        ).value
        .trim()
        .toLowerCase();

    const rows =
        document.querySelectorAll(
            "#" + config.tableId + " tbody tr"
        );

    rows.forEach(row => {

        const customerNo =
            row.cells[1]
                .textContent
                .trim()
                .toLowerCase();

        const customerName =
            row.cells[2]
                .textContent
                .trim()
                .toLowerCase();

        const status =
            row.getAttribute("data-status")
                ?.trim()
                .toLowerCase() || "";

        const owner =
            row.cells[4]
                .textContent
                .trim()
                .toLowerCase();

        const registerDate =
            row.cells[0]
                .textContent
                .trim()
                .toLowerCase();

        let value = "";

        if (field === "customerNo") {
            value = customerNo;
        }

        else if (field === "customerName") {
            value = customerName;
        }

        else if (field === "status") {
            value = status;
        }

        else if (field === "owner") {
            value = owner;
        }

        else if (field === "registerDate") {
            value = registerDate;
        }

        const match =
            searchText === "" ||
            value.includes(searchText);

        row.style.display =
            match
                ? ""
                : "none";

    });

}


/* =====================================================
   CLEAR FILTERS
===================================================== */

function clearFilters(tableType) {

    const config = tableConfig[tableType];

    document.getElementById(
        config.searchFieldId
    ).value = "customerNo";

    const input =
        document.getElementById(
            config.searchInputId
        );

    input.value = "";

    input.placeholder =
        "Search Customer No...";

    const rows =
        document.querySelectorAll(
            "#" + config.tableId + " tbody tr"
        );

    rows.forEach(row => {
        row.style.display = "";
    });

}


/* =====================================================
   SORT TABLE
===================================================== */

function sortTable(tableType, column) {

    const config = tableConfig[tableType];

    const table =
        document.getElementById(
            config.tableId
        );

    const tbody =
        table.querySelector("tbody");

    const rows =
        Array.from(
            tbody.querySelectorAll("tr")
        );

    const sortState =
        sortStates[tableType];

    if (sortState.column === column) {

        sortState.direction =
            sortState.direction === "asc"
                ? "desc"
                : "asc";

    }

    else {

        sortState.column = column;
        sortState.direction = "asc";

    }

    table
        .querySelectorAll(".sort-icon")
        .forEach(icon => {

            icon.textContent = "↕";

            icon.classList.remove(
                "sort-active"
            );

        });

    const activeIcon =
        document.getElementById(
            config.sortPrefix + column
        );

    activeIcon.textContent =
        sortState.direction === "asc"
            ? "↑"
            : "↓";

    activeIcon.classList.add(
        "sort-active"
    );

    rows.sort((a, b) => {

        let valueA;
        let valueB;

        if (column === "registerDate") {

            valueA =
                parseThaiDate(
                    a.cells[0]
                        .textContent
                        .trim()
                );

            valueB =
                parseThaiDate(
                    b.cells[0]
                        .textContent
                        .trim()
                );

        }

        else if (column === "requestCount") {

            valueA =
                parseInt(
                    a.cells[5]
                        .textContent
                        .trim()
                ) || 0;

            valueB =
                parseInt(
                    b.cells[5]
                        .textContent
                        .trim()
                ) || 0;

        }

        else if (column === "caseAging") {

            valueA =
                parseInt(
                    a.cells[6]
                        .textContent
                        .trim()
                ) || 0;

            valueB =
                parseInt(
                    b.cells[6]
                        .textContent
                        .trim()
                ) || 0;

        }

        else if (column === "lastUpdate") {

            valueA =
                parseThaiDateTime(
                    a.cells[7]
                        .textContent
                        .trim()
                );

            valueB =
                parseThaiDateTime(
                    b.cells[7]
                        .textContent
                        .trim()
                );

        }

        if (sortState.direction === "asc") {
            return valueA - valueB;
        }

        else {
            return valueB - valueA;
        }

    });

    rows.forEach(row => {
        tbody.appendChild(row);
    });

}


/* =====================================================
   PARSE THAI DATE
   DD/MM/YYYY
===================================================== */

function parseThaiDate(dateString) {

    const parts =
        dateString.split("/");

    const day =
        parseInt(parts[0]);

    const month =
        parseInt(parts[1]);

    const year =
        parseInt(parts[2]) - 543;

    return new Date(
        year,
        month - 1,
        day
    ).getTime();

}


/* =====================================================
   PARSE THAI DATE TIME
   DD/MM/YYYY HH:MM
===================================================== */

function parseThaiDateTime(dateString) {

    const parts =
        dateString.split(" ");

    const datePart =
        parts[0];

    const timePart =
        parts[1] || "00:00";

    const date =
        datePart.split("/");

    const time =
        timePart.split(":");

    const day =
        parseInt(date[0]);

    const month =
        parseInt(date[1]);

    const year =
        parseInt(date[2]) - 543;

    const hour =
        parseInt(time[0]) || 0;

    const minute =
        parseInt(time[1]) || 0;

    return new Date(
        year,
        month - 1,
        day,
        hour,
        minute
    ).getTime();

}



    // Keep original inline HTML event handlers working from the global scope.
    window.changeSearchField = changeSearchField;
    window.clearFilters = clearFilters;
    window.filterTable = filterTable;
    window.parseThaiDate = parseThaiDate;
    window.parseThaiDateTime = parseThaiDateTime;
    window.sortTable = sortTable;
})();


/* =========================================================
   PAGE: new.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'new') {
        return;
    }




/* =====================================================
   SEARCH PLACEHOLDER
===================================================== */

function updateSearchPlaceholder() {

    const field =
        document.getElementById("searchField");

    const input =
        document.getElementById("caseSearch");


    const selectedField =
        field.value;


    /* =========================
       NO FIELD
    ========================= */

    if (selectedField === "") {

        input.value = "";

        input.disabled = true;

        input.placeholder =
            "Select field first...";

        filterCases();

        return;

    }


    /* =========================
       ENABLE SEARCH
    ========================= */

    input.disabled = false;


    if (selectedField === "customerNo") {

        input.placeholder =
            "Search Customer No...";

    }


    if (selectedField === "customerName") {

        input.placeholder =
            "Search Customer Name...";

    }


    if (selectedField === "status") {

        input.placeholder =
            "Search Status...";

    }


    if (selectedField === "registerDate") {

        input.placeholder =
            "Search Register Date...";

    }


    input.focus();


    filterCases();

}



/* =====================================================
   FILTER CASES
===================================================== */

function filterCases() {


    const selectedField =
        document.getElementById("searchField").value;


    const searchValue =
        document
            .getElementById("caseSearch")
            .value
            .trim()
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    let visibleCount = 0;


    rows.forEach(row => {


        /* =========================
           NO FIELD SELECTED
        ========================= */

        if (selectedField === "") {

            row.style.display = "";

            visibleCount++;

            return;

        }


        /* =========================
           GET DATA
        ========================= */

        const value =
            row
                .getAttribute(
                    "data-" + convertFieldName(selectedField)
                )
                ?.toLowerCase() || "";


        /* =========================
           MATCH
        ========================= */

        const match =
            searchValue === "" ||
            value.includes(searchValue);


        /* =========================
           SHOW / HIDE
        ========================= */

        if (match) {

            row.style.display = "";

            visibleCount++;

        } else {

            row.style.display = "none";

        }

    });


    /* =========================
       NO RESULT
    ========================= */

    const noResult =
        document.getElementById("noResult");


    if (visibleCount === 0) {

        noResult.style.display = "block";

    } else {

        noResult.style.display = "none";

    }

}



/* =====================================================
   FIELD NAME CONVERSION
===================================================== */

function convertFieldName(field) {


    const mapping = {

        customerNo: "customer-no",

        customerName: "customer-name",

        status: "status",

        registerDate: "register-date"

    };


    return mapping[field] || field;

}



/* =====================================================
   CLEAR FILTER
===================================================== */

function clearFilters() {


    /* =========================
       CLEAR DROPDOWN
    ========================= */

    document.getElementById("searchField").value =
        "";


    /* =========================
       CLEAR SEARCH
    ========================= */

    const input =
        document.getElementById("caseSearch");


    input.value = "";

    input.disabled = true;

    input.placeholder =
        "Select field first...";


    /* =========================
       SHOW ALL ROWS
    ========================= */

    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    rows.forEach(row => {

        row.style.display = "";

    });


    /* =========================
       HIDE NO RESULT
    ========================= */

    document.getElementById("noResult")
        .style.display = "none";

}



/* =====================================================
   SORT
===================================================== */

const sortState = {

    registerDate: "none",

    requestCount: "none",

    caseAging: "none",

    lastUpdate: "none"

};



function sortTable(column) {


    /* =========================
       CHANGE SORT ORDER
    ========================= */

    if (
        sortState[column] === "none" ||
        sortState[column] === "desc"
    ) {

        sortState[column] = "asc";

    } else {

        sortState[column] = "desc";

    }


    /* =========================
       RESET OTHER ICONS
    ========================= */

    Object.keys(sortState).forEach(key => {

        if (key !== column) {

            sortState[key] = "none";

            const icon =
                document.getElementById(
                    "sort-" + key
                );

            if (icon) {

                icon.textContent = "↕";

            }

        }

    });


    /* =========================
       CURRENT ICON
    ========================= */

    const currentIcon =
        document.getElementById(
            "sort-" + column
        );


    if (
        sortState[column] === "asc"
    ) {

        currentIcon.textContent = "↑";

    } else {

        currentIcon.textContent = "↓";

    }


    /* =========================
       GET TABLE
    ========================= */

    const tbody =
        document
            .getElementById("caseTable")
            .querySelector("tbody");


    const rows =
        Array.from(
            tbody.querySelectorAll("tr")
        );


    /* =========================
       SORT
    ========================= */

    rows.sort((a, b) => {


        let valueA;
        let valueB;


        /* =========================
           REGISTER DATE
        ========================= */

        if (
            column === "registerDate"
        ) {

            valueA =
                parseThaiDate(
                    a.dataset.registerDate
                );

            valueB =
                parseThaiDate(
                    b.dataset.registerDate
                );

        }


        /* =========================
           REQUEST COUNT
        ========================= */

        if (
            column === "requestCount"
        ) {

            valueA =
                Number(
                    a.dataset.requestCount
                );

            valueB =
                Number(
                    b.dataset.requestCount
                );

        }


        /* =========================
           CASE AGING
        ========================= */

        if (
            column === "caseAging"
        ) {

            valueA =
                Number(
                    a.dataset.caseAging
                );

            valueB =
                Number(
                    b.dataset.caseAging
                );

        }


        /* =========================
           LAST UPDATE
        ========================= */

        if (
            column === "lastUpdate"
        ) {

            valueA =
                parseThaiDateTime(
                    a.dataset.lastUpdate
                );

            valueB =
                parseThaiDateTime(
                    b.dataset.lastUpdate
                );

        }


        /* =========================
           RETURN
        ========================= */

        if (
            sortState[column] === "asc"
        ) {

            return valueA - valueB;

        } else {

            return valueB - valueA;

        }

    });


    /* =========================
       RE-APPEND
    ========================= */

    rows.forEach(row => {

        tbody.appendChild(row);

    });

}



/* =====================================================
   PARSE THAI DATE
   DD/MM/YYYY
===================================================== */

function parseThaiDate(dateString) {


    const parts =
        dateString.split("/");


    const day =
        parseInt(parts[0]);


    const month =
        parseInt(parts[1]) - 1;


    const year =
        parseInt(parts[2]) - 543;


    return new Date(
        year,
        month,
        day
    ).getTime();

}



/* =====================================================
   PARSE THAI DATETIME
   DD/MM/YYYY HH:MM
===================================================== */

function parseThaiDateTime(dateString) {


    const parts =
        dateString.split(" ");


    const datePart =
        parts[0];


    const timePart =
        parts[1] || "00:00";


    const date =
        datePart.split("/");


    const time =
        timePart.split(":");


    const day =
        parseInt(date[0]);


    const month =
        parseInt(date[1]) - 1;


    const year =
        parseInt(date[2]) - 543;


    const hour =
        parseInt(time[0]);


    const minute =
        parseInt(time[1]);


    return new Date(
        year,
        month,
        day,
        hour,
        minute
    ).getTime();

}



    // Keep original inline HTML event handlers working from the global scope.
    window.clearFilters = clearFilters;
    window.convertFieldName = convertFieldName;
    window.filterCases = filterCases;
    window.parseThaiDate = parseThaiDate;
    window.parseThaiDateTime = parseThaiDateTime;
    window.sortTable = sortTable;
    window.updateSearchPlaceholder = updateSearchPlaceholder;
})();


/* =========================================================
   PAGE: requested.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'requested') {
        return;
    }




/* =====================================================
   SEARCH PLACEHOLDER
===================================================== */

function updateSearchPlaceholder() {


    const field =
        document.getElementById("searchField");


    const input =
        document.getElementById("caseSearch");


    const selectedField =
        field.value;


    /* =========================
       CLEAR / NO FIELD
    ========================= */

    if (selectedField === "") {

        input.value = "";

        input.disabled = true;

        input.placeholder =
            "Select field first...";

        filterCases();

        return;

    }


    /* =========================
       ENABLE SEARCH
    ========================= */

    input.disabled = false;


    if (selectedField === "customerNo") {

        input.placeholder =
            "Search Customer No...";

    }


    if (selectedField === "customerName") {

        input.placeholder =
            "Search Customer Name...";

    }


    if (selectedField === "status") {

        input.placeholder =
            "Search Status...";

    }


    if (selectedField === "registerDate") {

        input.placeholder =
            "Search Register Date...";

    }


    input.focus();


    filterCases();

}



/* =====================================================
   FILTER CASES
===================================================== */

function filterCases() {


    const selectedField =
        document.getElementById("searchField").value;


    const searchValue =
        document
            .getElementById("caseSearch")
            .value
            .trim()
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    let visibleCount = 0;


    rows.forEach(row => {


        /* =========================
           NO FIELD
        ========================= */

        if (selectedField === "") {

            row.style.display = "";

            visibleCount++;

            return;

        }


        /* =========================
           GET DATA
        ========================= */

        const dataAttribute =
            getDataAttribute(selectedField);


        const value =
            row
                .getAttribute(dataAttribute)
                ?.toLowerCase() || "";


        /* =========================
           MATCH
        ========================= */

        const match =
            searchValue === "" ||
            value.includes(searchValue);


        /* =========================
           SHOW / HIDE
        ========================= */

        if (match) {

            row.style.display = "";

            visibleCount++;

        } else {

            row.style.display = "none";

        }

    });


    /* =========================
       NO RESULT
    ========================= */

    const noResult =
        document.getElementById("noResult");


    if (visibleCount === 0) {

        noResult.style.display = "block";

    } else {

        noResult.style.display = "none";

    }

}



/* =====================================================
   DATA ATTRIBUTE
===================================================== */

function getDataAttribute(field) {


    const mapping = {

        customerNo:
            "data-customer-no",

        customerName:
            "data-customer-name",

        status:
            "data-status",

        registerDate:
            "data-register-date"

    };


    return mapping[field];

}



/* =====================================================
   CLEAR FILTER
===================================================== */

function clearFilters() {


    /* =========================
       CLEAR DROPDOWN
    ========================= */

    document
        .getElementById("searchField")
        .value = "";


    /* =========================
       CLEAR SEARCH
    ========================= */

    const input =
        document.getElementById("caseSearch");


    input.value = "";

    input.disabled = true;

    input.placeholder =
        "Select field first...";


    /* =========================
       SHOW ALL ROWS
    ========================= */

    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    rows.forEach(row => {

        row.style.display = "";

    });


    /* =========================
       HIDE NO RESULT
    ========================= */

    document
        .getElementById("noResult")
        .style.display = "none";

}



/* =====================================================
   SORT STATE
===================================================== */

const sortState = {

    registerDate: "none",

    requestCount: "none",

    caseAging: "none",

    requestDate: "none"

};



/* =====================================================
   SORT TABLE
===================================================== */

function sortTable(column) {


    /* =========================
       CHANGE SORT ORDER
    ========================= */

    if (

        sortState[column] === "none" ||

        sortState[column] === "desc"

    ) {

        sortState[column] = "asc";

    } else {

        sortState[column] = "desc";

    }



    /* =========================
       RESET OTHER SORT
    ========================= */

    Object.keys(sortState).forEach(key => {


        if (key !== column) {

            sortState[key] = "none";


            const icon =
                document.getElementById(
                    "sort-" + key
                );


            if (icon) {

                icon.textContent = "↕";

            }

        }

    });



    /* =========================
       CURRENT SORT ICON
    ========================= */

    const currentIcon =
        document.getElementById(
            "sort-" + column
        );


    if (
        sortState[column] === "asc"
    ) {

        currentIcon.textContent = "↑";

    } else {

        currentIcon.textContent = "↓";

    }



    /* =========================
       GET TABLE BODY
    ========================= */

    const tbody =
        document
            .getElementById("caseTable")
            .querySelector("tbody");


    const rows =
        Array.from(
            tbody.querySelectorAll("tr")
        );



    /* =========================
       SORT ROWS
    ========================= */

    rows.sort((a, b) => {


        let valueA;

        let valueB;



        /* =========================
           REGISTER DATE
        ========================= */

        if (
            column === "registerDate"
        ) {

            valueA =
                parseThaiDate(
                    a.dataset.registerDate
                );


            valueB =
                parseThaiDate(
                    b.dataset.registerDate
                );

        }



        /* =========================
           REQUEST COUNT
        ========================= */

        if (
            column === "requestCount"
        ) {

            valueA =
                Number(
                    a.dataset.requestCount
                );


            valueB =
                Number(
                    b.dataset.requestCount
                );

        }



        /* =========================
           CASE AGING
        ========================= */

        if (
            column === "caseAging"
        ) {

            valueA =
                Number(
                    a.dataset.caseAging
                );


            valueB =
                Number(
                    b.dataset.caseAging
                );

        }



        /* =========================
           REQUEST DATE
        ========================= */

        if (
            column === "requestDate"
        ) {

            valueA =
                parseThaiDateTime(
                    a.dataset.requestDate
                );


            valueB =
                parseThaiDateTime(
                    b.dataset.requestDate
                );

        }



        /* =========================
           RETURN SORT
        ========================= */

        if (
            sortState[column] === "asc"
        ) {

            return valueA - valueB;

        } else {

            return valueB - valueA;

        }

    });



    /* =========================
       RE-APPEND ROWS
    ========================= */

    rows.forEach(row => {

        tbody.appendChild(row);

    });

}



/* =====================================================
   PARSE THAI DATE
===================================================== */

function parseThaiDate(dateString) {


    const parts =
        dateString.split("/");


    const day =
        parseInt(parts[0]);


    const month =
        parseInt(parts[1]) - 1;


    const year =
        parseInt(parts[2]) - 543;


    return new Date(

        year,

        month,

        day

    ).getTime();

}



/* =====================================================
   PARSE THAI DATE TIME
===================================================== */

function parseThaiDateTime(dateString) {


    const parts =
        dateString.split(" ");


    const datePart =
        parts[0];


    const timePart =
        parts[1] || "00:00";


    const date =
        datePart.split("/");


    const time =
        timePart.split(":");


    const day =
        parseInt(date[0]);


    const month =
        parseInt(date[1]) - 1;


    const year =
        parseInt(date[2]) - 543;


    const hour =
        parseInt(time[0]);


    const minute =
        parseInt(time[1]);


    return new Date(

        year,

        month,

        day,

        hour,

        minute

    ).getTime();

}



    // Keep original inline HTML event handlers working from the global scope.
    window.clearFilters = clearFilters;
    window.filterCases = filterCases;
    window.getDataAttribute = getDataAttribute;
    window.parseThaiDate = parseThaiDate;
    window.parseThaiDateTime = parseThaiDateTime;
    window.sortTable = sortTable;
    window.updateSearchPlaceholder = updateSearchPlaceholder;
})();


/* =========================================================
   PAGE: submitted.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'submitted') {
        return;
    }




/* =========================
   SEARCH PLACEHOLDER
========================= */

function updateSearchPlaceholder() {

    const field =
        document.getElementById("searchField").value;

    const searchInput =
        document.getElementById("caseSearch");


    if (field === "") {

        searchInput.value = "";

        searchInput.disabled = true;

        searchInput.placeholder =
            "Select field first...";

        filterCases();

        return;
    }


    searchInput.disabled = false;


    if (field === "customerNo") {

        searchInput.placeholder =
            "Search Customer No...";

    }

    else if (field === "customerName") {

        searchInput.placeholder =
            "Search Customer Name...";

    }

    else if (field === "status") {

        searchInput.placeholder =
            "Search Status...";

    }

    else if (field === "registerDate") {

        searchInput.placeholder =
            "Search Register Date...";

    }


    searchInput.focus();

    filterCases();

}



/* =========================
   FILTER CASES
========================= */

function filterCases() {

    const field =
        document.getElementById("searchField").value;


    const keyword =
        document
            .getElementById("caseSearch")
            .value
            .trim()
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    let visibleCount = 0;


    rows.forEach(row => {


        /* =========================
           DEFAULT
        ========================= */

        if (field === "" || keyword === "") {

            row.style.display = "";

            visibleCount++;

            return;

        }


        let value = "";


        /* =========================
           CUSTOMER NO
        ========================= */

        if (field === "customerNo") {

            value =
                row.cells[1]
                    .textContent
                    .trim()
                    .toLowerCase();

        }


        /* =========================
           CUSTOMER NAME
        ========================= */

        else if (field === "customerName") {

            value =
                row.cells[2]
                    .textContent
                    .trim()
                    .toLowerCase();

        }


        /* =========================
           STATUS
        ========================= */

        else if (field === "status") {

            value =
                row.cells[3]
                    .textContent
                    .trim()
                    .toLowerCase();

        }


        /* =========================
           REGISTER DATE
        ========================= */

        else if (field === "registerDate") {

            value =
                row.cells[0]
                    .textContent
                    .trim()
                    .toLowerCase();

        }


        /* =========================
           MATCH
        ========================= */

        if (
            value.includes(keyword)
        ) {

            row.style.display = "";

            visibleCount++;

        }

        else {

            row.style.display = "none";

        }

    });


    /* =========================
       NO RESULT
    ========================= */

    const noResult =
        document.getElementById("noResult");


    if (visibleCount === 0) {

        noResult.style.display = "block";

    }

    else {

        noResult.style.display = "none";

    }

}



/* =========================
   CLEAR FILTER
========================= */

function clearFilters() {

    /* =========================
       CLEAR DROPDOWN
    ========================= */

    document.getElementById(
        "searchField"
    ).value = "";


    /* =========================
       CLEAR SEARCH
    ========================= */

    const searchInput =
        document.getElementById("caseSearch");


    searchInput.value = "";

    searchInput.disabled = true;

    searchInput.placeholder =
        "Select field first...";


    /* =========================
       SHOW ALL ROWS
    ========================= */

    document
        .querySelectorAll(
            "#caseTable tbody tr"
        )
        .forEach(row => {

            row.style.display = "";

        });


    document.getElementById(
        "noResult"
    ).style.display = "none";

}



/* =========================
   SORT STATE
========================= */

const sortDirections = {};


/* =========================
   SORT TABLE
========================= */

function sortTable(columnIndex, type) {

    const table =
        document.getElementById("caseTable");

    const tbody =
        table.querySelector("tbody");


    const rows =
        Array.from(
            tbody.querySelectorAll("tr")
        );


    /* =========================
       CHANGE DIRECTION
    ========================= */

    if (
        !sortDirections[columnIndex] ||
        sortDirections[columnIndex] === "desc"
    ) {

        sortDirections[columnIndex] = "asc";

    }

    else {

        sortDirections[columnIndex] = "desc";

    }


    const direction =
        sortDirections[columnIndex] === "asc"
            ? 1
            : -1;


    /* =========================
       SORT
    ========================= */

    rows.sort((a, b) => {

        let valueA;
        let valueB;


        /* =========================
           DATE
        ========================= */

        if (type === "date") {

            valueA =
                parseThaiDate(
                    a.cells[columnIndex]
                        .textContent
                        .trim()
                );

            valueB =
                parseThaiDate(
                    b.cells[columnIndex]
                        .textContent
                        .trim()
                );

        }


        /* =========================
           DATETIME
        ========================= */

        else if (type === "datetime") {

            valueA =
                parseThaiDateTime(
                    a.cells[columnIndex]
                        .textContent
                        .trim()
                );

            valueB =
                parseThaiDateTime(
                    b.cells[columnIndex]
                        .textContent
                        .trim()
                );

        }


        /* =========================
           NUMBER
        ========================= */

        else if (type === "number") {

            valueA =
                parseFloat(
                    a.cells[columnIndex]
                        .textContent
                        .trim()
                ) || 0;

            valueB =
                parseFloat(
                    b.cells[columnIndex]
                        .textContent
                        .trim()
                ) || 0;

        }


        return (
            valueA - valueB
        ) * direction;

    });


    /* =========================
       APPEND SORTED ROWS
    ========================= */

    rows.forEach(row => {

        tbody.appendChild(row);

    });


    /* =========================
       RESET ALL ICONS
    ========================= */

    document
        .querySelectorAll(".sort-icon")
        .forEach(icon => {

            icon.textContent = "↕";

        });


    /* =========================
       UPDATE CURRENT ICON
    ========================= */

    const currentIcon =
        document.getElementById(
            "sortIcon" + columnIndex
        );


    if (currentIcon) {

        currentIcon.textContent =
            sortDirections[columnIndex] === "asc"
                ? "↑"
                : "↓";

    }


    /* =========================
       RE-APPLY FILTER
    ========================= */

    filterCases();

}



/* =========================
   PARSE THAI DATE
========================= */

function parseThaiDate(dateString) {

    const parts =
        dateString.split("/");


    if (parts.length !== 3) {

        return 0;

    }


    const day =
        parseInt(parts[0], 10);

    const month =
        parseInt(parts[1], 10) - 1;

    const year =
        parseInt(parts[2], 10) - 543;


    return new Date(
        year,
        month,
        day
    ).getTime();

}



/* =========================
   PARSE THAI DATETIME
========================= */

function parseThaiDateTime(dateString) {

    const parts =
        dateString.split(" ");


    const datePart =
        parts[0];


    const timePart =
        parts[1] || "00:00";


    const dateValue =
        parseThaiDate(datePart);


    const timeParts =
        timePart.split(":");


    const hour =
        parseInt(timeParts[0], 10) || 0;

    const minute =
        parseInt(timeParts[1], 10) || 0;


    return (
        dateValue +
        (
            hour * 60 * 60 * 1000
        ) +
        (
            minute * 60 * 1000
        )
    );

}



    // Keep original inline HTML event handlers working from the global scope.
    window.clearFilters = clearFilters;
    window.filterCases = filterCases;
    window.parseThaiDate = parseThaiDate;
    window.parseThaiDateTime = parseThaiDateTime;
    window.sortTable = sortTable;
    window.updateSearchPlaceholder = updateSearchPlaceholder;
})();


/* =========================================================
   PAGE: done.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'done') {
        return;
    }




/* =========================
   FILTER FIELD CHANGE
========================= */

function handleFilterFieldChange() {

    const field =
        document.getElementById("filterField").value;

    const searchInput =
        document.getElementById("caseSearch");


    /* =========================
       NO FIELD SELECTED
    ========================= */

    if (field === "") {

        searchInput.value = "";

        searchInput.disabled = true;

        searchInput.placeholder =
            "Select field first...";

        filterCases();

        return;

    }


    /* =========================
       ENABLE SEARCH
    ========================= */

    searchInput.disabled = false;


    /* =========================
       CHANGE PLACEHOLDER
    ========================= */

    const placeholders = {

        customerNo:
            "Search Customer No...",

        customerName:
            "Search Customer Name...",

        status:
            "Search Status...",

        registerDate:
            "Search Register Date..."

    };


    searchInput.placeholder =
        placeholders[field];


    searchInput.focus();


    filterCases();

}



/* =========================
   FILTER CASES
========================= */

function filterCases() {


    const field =
        document.getElementById("filterField").value;


    const searchValue =
        document
            .getElementById("caseSearch")
            .value
            .trim()
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#caseTable tbody tr"
        );


    /* =========================
       IF NO FIELD
    ========================= */

    if (field === "") {

        rows.forEach(row => {

            row.style.display = "";

        });

        return;

    }


    /* =========================
       FILTER ROWS
    ========================= */

    rows.forEach(row => {


        let value = "";


        /* =========================
           GET SELECTED FIELD
        ========================= */

        if (field === "customerNo") {

            value =
                row
                    .querySelector(".customerNo")
                    ?.textContent
                    .trim()
                    .toLowerCase() || "";

        }


        if (field === "customerName") {

            value =
                row
                    .querySelector(".customerName")
                    ?.textContent
                    .trim()
                    .toLowerCase() || "";

        }


        if (field === "status") {

            value =
                row
                    .querySelector(".status")
                    ?.textContent
                    .trim()
                    .toLowerCase() || "";

        }


        if (field === "registerDate") {

            value =
                row
                    .querySelector(".registerDate")
                    ?.textContent
                    .trim()
                    .toLowerCase() || "";

        }


        /* =========================
           MATCH
        ========================= */

        const match =
            value.includes(searchValue);


        /* =========================
           SHOW / HIDE
        ========================= */

        if (match) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}



/* =========================
   CLEAR FILTER
========================= */

function clearFilters() {


    /* =========================
       CLEAR DROPDOWN
    ========================= */

    document.getElementById(
        "filterField"
    ).value = "";


    /* =========================
       CLEAR SEARCH
    ========================= */

    const searchInput =
        document.getElementById(
            "caseSearch"
        );

    searchInput.value = "";

    searchInput.disabled = true;

    searchInput.placeholder =
        "Select field first...";


    /* =========================
       SHOW ALL ROWS
    ========================= */

    document
        .querySelectorAll(
            "#caseTable tbody tr"
        )
        .forEach(row => {

            row.style.display = "";

        });

}



/* =========================
   SORT STATE
========================= */

const sortState = {

    registerDate: "none",

    requestCount: "none",

    aging: "none",

    completedDate: "none"

};



/* =========================
   SORT TABLE
========================= */

function sortTable(column) {


    /* =========================
       CHANGE SORT ORDER
    ========================= */

    if (
        sortState[column] === "none" ||
        sortState[column] === "desc"
    ) {

        sortState[column] = "asc";

    } else {

        sortState[column] = "desc";

    }


    /* =========================
       RESET OTHER ICONS
    ========================= */

    Object.keys(sortState).forEach(key => {

        if (key !== column) {

            document.getElementById(
                "sort-" + key
            ).textContent = "↕";

            sortState[key] = "none";

        }

    });


    /* =========================
       UPDATE CURRENT ICON
    ========================= */

    document.getElementById(
        "sort-" + column
    ).textContent =
        sortState[column] === "asc"
            ? "↑"
            : "↓";


    /* =========================
       GET TABLE
    ========================= */

    const tbody =
        document.querySelector(
            "#caseTable tbody"
        );


    const rows =
        Array.from(
            tbody.querySelectorAll("tr")
        );


    /* =========================
       SORT
    ========================= */

    rows.sort((a, b) => {


        let valueA;
        let valueB;


        /* =========================
           REGISTER DATE
        ========================= */

        if (column === "registerDate") {

            valueA =
                parseThaiDate(
                    a.querySelector(
                        ".registerDate"
                    ).textContent.trim()
                );

            valueB =
                parseThaiDate(
                    b.querySelector(
                        ".registerDate"
                    ).textContent.trim()
                );

        }


        /* =========================
           REQUEST COUNT
        ========================= */

        if (column === "requestCount") {

            valueA =
                parseInt(
                    a.querySelector(
                        ".requestCount"
                    ).textContent.trim()
                ) || 0;

            valueB =
                parseInt(
                    b.querySelector(
                        ".requestCount"
                    ).textContent.trim()
                ) || 0;

        }


        /* =========================
           CASE AGING
        ========================= */

        if (column === "aging") {

            valueA =
                parseInt(
                    a.querySelector(
                        ".aging"
                    ).textContent.trim()
                ) || 0;

            valueB =
                parseInt(
                    b.querySelector(
                        ".aging"
                    ).textContent.trim()
                ) || 0;

        }


        /* =========================
           COMPLETED DATE
        ========================= */

        if (column === "completedDate") {

            valueA =
                parseThaiDateTime(
                    a.querySelector(
                        ".completedDate"
                    ).textContent.trim()
                );

            valueB =
                parseThaiDateTime(
                    b.querySelector(
                        ".completedDate"
                    ).textContent.trim()
                );

        }


        /* =========================
           ASC / DESC
        ========================= */

        if (
            sortState[column] === "asc"
        ) {

            return valueA - valueB;

        } else {

            return valueB - valueA;

        }

    });


    /* =========================
       RE-APPEND ROWS
    ========================= */

    rows.forEach(row => {

        tbody.appendChild(row);

    });

}



/* =========================
   PARSE THAI DATE
   DD/MM/YYYY
========================= */

function parseThaiDate(dateString) {


    const parts =
        dateString.split("/");


    const day =
        parseInt(parts[0], 10);

    const month =
        parseInt(parts[1], 10) - 1;

    const year =
        parseInt(parts[2], 10) - 543;


    return new Date(
        year,
        month,
        day
    ).getTime();

}



/* =========================
   PARSE THAI DATE TIME
   DD/MM/YYYY HH:mm
========================= */

function parseThaiDateTime(dateString) {


    const parts =
        dateString.split(" ");


    const datePart =
        parts[0];

    const timePart =
        parts[1] || "00:00";


    const date =
        datePart.split("/");


    const day =
        parseInt(date[0], 10);

    const month =
        parseInt(date[1], 10) - 1;

    const year =
        parseInt(date[2], 10) - 543;


    const time =
        timePart.split(":");


    const hour =
        parseInt(time[0], 10) || 0;

    const minute =
        parseInt(time[1], 10) || 0;


    return new Date(
        year,
        month,
        day,
        hour,
        minute
    ).getTime();

}



    // Keep original inline HTML event handlers working from the global scope.
    window.clearFilters = clearFilters;
    window.filterCases = filterCases;
    window.handleFilterFieldChange = handleFilterFieldChange;
    window.parseThaiDate = parseThaiDate;
    window.parseThaiDateTime = parseThaiDateTime;
    window.sortTable = sortTable;
})();


/* =========================================================
   PAGE: case-detail.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'case-detail') {
        return;
    }




        /* =========================
           Tab Function
        ========================= */

        function openTab(tabId, btn) {

            document
                .querySelectorAll('.tab-content')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .querySelectorAll('.tab-btn')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .getElementById(tabId)
                .classList.add('active');


            btn.classList.add('active');

        }



        let currentStatus = 1;
        let isDocumentEditing = false;


        /* =========================
           Status Function
        ========================= */

        function setStatus(status) {

            currentStatus = status;
            isDocumentEditing = false;

            const steps =
                document.querySelectorAll('.status-step');

            const lines =
                document.querySelectorAll('.status-line');


            /* =========================
               Reset Status Bar
            ========================= */

            steps.forEach(step => {

                step.classList.remove('active');
                step.classList.remove('completed');

            });


            lines.forEach(line => {

                line.classList.remove('completed');

            });



            /* =========================
               Update Status Bar
            ========================= */

            steps.forEach((step, index) => {

                const stepNumber = index + 1;


                if (stepNumber < status) {

                    step.classList.add('completed');

                }


                if (stepNumber === status) {

                    step.classList.add('active');

                }

            });



            /* =========================
               Update Status Lines
            ========================= */

            lines.forEach((line, index) => {

                if (index < status - 1) {

                    line.classList.add('completed');

                }

            });



            /* =========================
               Update Sidebar
            ========================= */

            const menuItems = [

                'menu-new',
                'menu-requested',
                'menu-submitted',
                'menu-done'

            ];


            menuItems.forEach(id => {

                document
                    .getElementById(id)
                    .classList.remove('active');

            });


            document
                .getElementById(menuItems[status - 1])
                .classList.add('active');



            /* =========================
               Load Data
            ========================= */

            if (status === 1) {

                loadNewData();

            }


            if (status === 2) {

                loadRequestedData();

            }


            if (status === 3) {

                loadSubmittedData();

            }


            if (status === 4) {

                loadDoneData();

            }


            /* =========================
               Status UI / Read Only
            ========================= */

            updateStatusUI();

        }



        /* =========================
           Status UI
        ========================= */

        function updateStatusUI() {

            const cancelBtn =
                document.getElementById("cancelBtn");

            const requestBtn =
                document.getElementById("requestBtn");

            const editDocumentsBtn =
                document.getElementById("editDocumentsBtn");

            cancelBtn.style.display = "inline-block";
            requestBtn.style.display = "inline-block";
            editDocumentsBtn.style.display = "none";

            cancelBtn.disabled = false;
            requestBtn.disabled = false;
            editDocumentsBtn.disabled = false;

            requestBtn.textContent = "Request";

            if (currentStatus === 2 || currentStatus === 3) {

                // Requested / Submitted: ใช้ action แบบเดียวกัน
                // เปิดหน้าเป็น read only, แสดง Cancel เผื่อผู้ใช้ยกเลิกการแก้ไข, ใช้ Re-request
                // และต้องกดปุ่มดินสอเพื่อยืนยันก่อนแก้ไข
                cancelBtn.style.display = "inline-block";
                requestBtn.textContent = "Re-request";
                editDocumentsBtn.style.display = "inline-flex";

                setReadOnly(!isDocumentEditing);
                requestBtn.disabled = !isDocumentEditing;
                editDocumentsBtn.disabled = isDocumentEditing;

                return;
            }

            if (currentStatus === 4) {

                // Done: read only และไม่มี action ใด ๆ
                cancelBtn.style.display = "none";
                requestBtn.style.display = "none";
                editDocumentsBtn.style.display = "none";

                setReadOnly(true);

                return;
            }

            // New: ใช้งานได้ตามเดิม
            setReadOnly(false);

        }


        /* =========================
           Read Only Function
        ========================= */

        function setReadOnly(isReadOnly) {

            const documentSection =
                document.getElementById("requestedDocumentsSection");

            documentSection
                .querySelectorAll('.document-row')
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    const hasSingleSubtype =
                        row.dataset.singleSubtype === "true";

                    row
                        .querySelectorAll('input[type="checkbox"]')
                        .forEach(item => {

                            if (item.classList.contains('document-type')) {

                                item.disabled = isReadOnly;
                                return;
                            }

                            if (
                                item.classList.contains('document-subtype') &&
                                hasSingleSubtype
                            ) {

                                item.disabled = true;

                            } else {

                                item.disabled =
                                    isReadOnly || !type.checked;

                            }

                        });

                    row
                        .querySelectorAll('select')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                        });

                    row
                        .querySelectorAll('.remark-box')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                            item.readOnly =
                                isReadOnly || !type.checked;

                        });

                });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.disabled = isReadOnly;
            }

            documentSection.classList.toggle(
                "readonly",
                isReadOnly
            );

        }


        /* =========================
           Confirm Edit Documents
        ========================= */

        function confirmEditDocuments() {

            if ((currentStatus !== 2 && currentStatus !== 3) || isDocumentEditing) {
                return;
            }

            const confirmed = confirm(
                "ต้องการแก้ไขรายการขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            isDocumentEditing = true;
            updateStatusUI();

        }


        /* =========================
           Toggle Document Row
        ========================= */

        function toggleDocumentRow(type) {

            const row =
                document.querySelector(
                    `.document-row[data-type="${type}"]`
                );

            const selected =
                row.querySelector('.document-type').checked;

            const subtypes =
                row.querySelectorAll('.document-subtype');

            const reason =
                row.querySelector('select');

            const remark =
                row.querySelector('.remark-box');

            const isReadOnly =
                document
                    .getElementById("requestedDocumentsSection")
                    .classList
                    .contains("readonly");

            row.classList.toggle(
                "disabled",
                !selected
            );

            const hasSingleSubtype =
                row.dataset.singleSubtype === "true";

            subtypes.forEach(item => {

                if (hasSingleSubtype) {

                    item.checked =
                        selected;

                    item.disabled =
                        true;

                } else {

                    item.disabled =
                        !selected || isReadOnly;

                    if (!selected) {
                        item.checked = false;
                    }

                }

            });

            if (reason) {
                reason.disabled =
                    !selected || isReadOnly;
            }

            remark.disabled =
                !selected || isReadOnly;

            remark.readOnly =
                !selected || isReadOnly;

            if (!selected) {

                if (reason) {
                    reason.value = "";
                }
                remark.value = "";

            }

        }


        /* =========================
           New
        ========================= */

        function loadNewData() {

            document.getElementById("appointmentDate").value = "";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";

            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "1 Day";

            document.getElementById("requestCount").textContent =
                "00";

            document.getElementById("submissionCount").textContent =
                "00";

            /* =========================
            New มี Owner
            ========================= */

            "block";

            document.getElementById("owner").textContent =
            "Agent001";


            /* =========================
               New ไม่มี Status Date /
               Status Aging
            ========================= */

            setStatusInfo(
                "",
                "",
                "",
                "",
                false
            );


            clearDocuments();

        }



        /* =========================
           Requested
        ========================= */

        function loadRequestedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Requested มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "00";


            /* =========================
               Request Date /
               Request Aging
            ========================= */

            setStatusInfo(
                "Request Date",
                "Request Aging",
                "15/08/2569 09:35",
                "1 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Submitted
        ========================= */

        function loadSubmittedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Submitted มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Submission Date /
               Submission Aging
            ========================= */

            setStatusInfo(
                "Submission Date",
                "Submission Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Done
        ========================= */

        function loadDoneData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Done มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Complete Date /
               Complete Aging
            ========================= */

            setStatusInfo(
                "Complete Date",
                "Complete Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Status Date / Status Aging
           
           Logic:
           New = ไม่แสดง Card
           Requested / Submitted / Done = แสดง
        ========================= */

        function setStatusInfo(
            dateLabel,
            agingLabel,
            dateValue,
            agingValue,
            showField
        ) {

            const dateItem =
                document.getElementById("statusDateItem");

            const agingItem =
                document.getElementById("statusAgingItem");


            /* =========================
               New
               
               ไม่แสดงทั้ง 2 field
               และไม่มี Card
            ========================= */

            if (showField !== true) {

                dateItem.style.display = "none";
                agingItem.style.display = "none";

                return;

            }


            /* =========================
               Requested /
               Submitted /
               Done
               
               แสดงทั้ง 2 field
            ========================= */

            dateItem.style.display = "block";
            agingItem.style.display = "block";


            /* =========================
               Dynamic Label
            ========================= */

            document.getElementById("statusDateLabel").textContent =
                dateLabel;

            document.getElementById("statusAgingLabel").textContent =
                agingLabel;


            /* =========================
               Dynamic Value
            ========================= */

            document.getElementById("statusDate").textContent =
                dateValue;

            document.getElementById("statusAging").textContent =
                agingValue;

        }



        /* =========================
           Clear Documents
        ========================= */

        function clearDocuments() {

            document
                .querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    type.checked = false;
                    type.disabled = false;

                    row
                        .querySelectorAll('.document-subtype')
                        .forEach(item => {

                            item.checked = false;
                            item.disabled = true;

                        });

                    const reason =
                        row.querySelector('select');

                    if (reason) {
                        reason.value = "";
                        reason.disabled = true;
                    }

                    const remark =
                        row.querySelector('.remark-box');

                    remark.value = "";
                    remark.disabled = true;
                    remark.readOnly = true;

                    row.classList.add('disabled');

                });

        }


        /* =========================
           Validate Documents
        ========================= */

        function validateDocuments() {

            const selectedRows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).filter(row =>
                row.querySelector('.document-type').checked
            );

            if (selectedRows.length === 0) {
                alert("กรุณาเลือกเอกสารอย่างน้อย 1 รายการ");
                return false;
            }

            for (const row of selectedRows) {

                const subtypeChecked =
                    row.querySelectorAll(
                        '.document-subtype:checked'
                    ).length > 0;

                if (!subtypeChecked) {
                    alert("กรุณาเลือก Sub-Type ของเอกสารที่เลือกให้ครบถ้วน");
                    return false;
                }

            }

            return true;

        }


        /* =========================
           Capture / Restore Document Form
        ========================= */

        function captureDocumentFormState() {

            const rows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).map(row => {

                const type = row.dataset.type;
                const documentType = row.querySelector('.document-type');
                const reason = row.querySelector('select');
                const remark = row.querySelector('.remark-box');

                return {
                    type: type,
                    selected: documentType ? documentType.checked : false,
                    subtypes: Array.from(
                        row.querySelectorAll('.document-subtype')
                    ).map(item => ({
                        value: item.value,
                        checked: item.checked
                    })),
                    reason: reason ? reason.value : '',
                    remark: remark ? remark.value : ''
                };

            });

            return {
                rows: rows,
                appointmentDate:
                    document.getElementById("appointmentDate")?.value || ""
            };

        }


        function restoreDocumentFormState(savedState) {

            if (!savedState || !Array.isArray(savedState.rows)) {
                return;
            }

            clearDocuments();

            savedState.rows.forEach(savedRow => {

                const row = document.querySelector(
                    `.document-row[data-type="${savedRow.type}"]`
                );

                if (!row) {
                    return;
                }

                const documentType = row.querySelector('.document-type');

                if (!documentType) {
                    return;
                }

                documentType.checked = savedRow.selected === true;
                toggleDocumentRow(savedRow.type);

                row.querySelectorAll('.document-subtype').forEach(item => {
                    const savedSubtype = savedRow.subtypes.find(
                        subtype => subtype.value === item.value
                    );

                    if (savedSubtype) {
                        item.checked = savedSubtype.checked;
                    }
                });

                const reason = row.querySelector('select');
                if (reason) {
                    reason.value = savedRow.reason || '';
                }

                const remark = row.querySelector('.remark-box');
                if (remark) {
                    remark.value = savedRow.remark || '';
                }

            });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = savedState.appointmentDate || "";
            }

        }


        /* =========================
           Confirm Request / Re-request
        ========================= */

        function confirmRequest() {

            if (currentStatus === 4) {
                return;
            }

            if ((currentStatus === 2 || currentStatus === 3) && !isDocumentEditing) {
                alert("กรุณากดปุ่มดินสอเพื่อแก้ไขรายการก่อน Re-request");
                return;
            }

            if (!validateDocuments()) {
                return;
            }

            const isReRequest = currentStatus === 2 || currentStatus === 3;

            const confirmed = confirm(
                isReRequest
                    ? "ยืนยันการขอเอกสารเพิ่มเติมใหม่ (Re-request) ใช่หรือไม่?"
                    : "ยืนยันการส่งคำขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            alert(
                isReRequest
                    ? "ส่งคำขอเอกสารเพิ่มเติมใหม่เรียบร้อย"
                    : "ส่งคำขอเรียบร้อย"
            );

            // เก็บค่าที่ user กรอก/แก้ล่าสุดก่อนเปลี่ยน status
            const savedDocumentState = captureDocumentFormState();

            if (isReRequest) {

                isDocumentEditing = false;

                if (currentStatus === 3) {

                    // Submitted -> Re-request -> ถอยกลับเป็น Requested
                    setStatus(2);

                    // setStatus(2) จะโหลดข้อมูล Requested ตัวอย่าง
                    // จึง restore ค่าที่เพิ่งแก้กลับเข้า card
                    restoreDocumentFormState(savedDocumentState);
                    setReadOnly(true);
                    updateStatusUI();

                } else {

                    // Requested -> Re-request -> ยังอยู่ Requested
                    restoreDocumentFormState(savedDocumentState);
                    updateStatusUI();

                }

            } else if (currentStatus === 1) {

                // New -> Request -> เปลี่ยนเป็น Requested
                // setStatus(2) จะอัปเดต status bar, sidebar, Request Count
                // และเปลี่ยน action เป็น flow ของ Requested
                setStatus(2);

                // คืนค่ารายการเอกสารที่ user เพิ่ง Request
                restoreDocumentFormState(savedDocumentState);

                // Requested ต้องเปิดมาเป็น read only
                isDocumentEditing = false;
                setReadOnly(true);
                updateStatusUI();
            }

        }


        /* =========================
           Reset Form
        ========================= */

        function resetForm() {

            // Requested / Submitted:
            // Cancel = ยกเลิกการแก้ไข และคืนข้อมูลเดิมของ status นั้น
            if (currentStatus === 2 || currentStatus === 3) {

                isDocumentEditing = false;

                if (currentStatus === 2) {
                    loadRequestedData();
                } else {
                    loadSubmittedData();
                }

                updateStatusUI();
                return;
            }

            // New: clear form และ Appointment Date
            clearDocuments();

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = "";
            }

        }


        /* =========================
           Default Status
           New
        ========================= */

        setStatus(1);

    

    // Keep original inline HTML event handlers working from the global scope.
    window.captureDocumentFormState = captureDocumentFormState;
    window.clearDocuments = clearDocuments;
    window.confirmEditDocuments = confirmEditDocuments;
    window.confirmRequest = confirmRequest;
    window.loadDoneData = loadDoneData;
    window.loadNewData = loadNewData;
    window.loadRequestedData = loadRequestedData;
    window.loadSubmittedData = loadSubmittedData;
    window.openTab = openTab;
    window.resetForm = resetForm;
    window.restoreDocumentFormState = restoreDocumentFormState;
    window.setReadOnly = setReadOnly;
    window.setStatus = setStatus;
    window.setStatusInfo = setStatusInfo;
    window.toggleDocumentRow = toggleDocumentRow;
    window.updateStatusUI = updateStatusUI;
    window.validateDocuments = validateDocuments;
})();


/* =========================================================
   PAGE: case-requested.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'case-requested') {
        return;
    }




        /* =========================
           Tab Function
        ========================= */

        function openTab(tabId, btn) {

            document
                .querySelectorAll('.tab-content')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .querySelectorAll('.tab-btn')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .getElementById(tabId)
                .classList.add('active');


            btn.classList.add('active');

        }



        let currentStatus = 1;
        let isDocumentEditing = false;


        /* =========================
           Status Function
        ========================= */

        function setStatus(status) {

            currentStatus = status;
            isDocumentEditing = false;

            const steps =
                document.querySelectorAll('.status-step');

            const lines =
                document.querySelectorAll('.status-line');


            /* =========================
               Reset Status Bar
            ========================= */

            steps.forEach(step => {

                step.classList.remove('active');
                step.classList.remove('completed');

            });


            lines.forEach(line => {

                line.classList.remove('completed');

            });



            /* =========================
               Update Status Bar
            ========================= */

            steps.forEach((step, index) => {

                const stepNumber = index + 1;


                if (stepNumber < status) {

                    step.classList.add('completed');

                }


                if (stepNumber === status) {

                    step.classList.add('active');

                }

            });



            /* =========================
               Update Status Lines
            ========================= */

            lines.forEach((line, index) => {

                if (index < status - 1) {

                    line.classList.add('completed');

                }

            });



            /* =========================
               Update Sidebar
            ========================= */

            const menuItems = [

                'menu-new',
                'menu-requested',
                'menu-submitted',
                'menu-done'

            ];


            menuItems.forEach(id => {

                document
                    .getElementById(id)
                    .classList.remove('active');

            });


            document
                .getElementById(menuItems[status - 1])
                .classList.add('active');



            /* =========================
               Load Data
            ========================= */

            if (status === 1) {

                loadNewData();

            }


            if (status === 2) {

                loadRequestedData();

            }


            if (status === 3) {

                loadSubmittedData();

            }


            if (status === 4) {

                loadDoneData();

            }


            /* =========================
               Status UI / Read Only
            ========================= */

            updateStatusUI();

        }



        /* =========================
           Status UI
        ========================= */

        function updateStatusUI() {

            const cancelBtn =
                document.getElementById("cancelBtn");

            const requestBtn =
                document.getElementById("requestBtn");

            const editDocumentsBtn =
                document.getElementById("editDocumentsBtn");

            cancelBtn.style.display = "inline-block";
            requestBtn.style.display = "inline-block";
            editDocumentsBtn.style.display = "none";

            cancelBtn.disabled = false;
            requestBtn.disabled = false;
            editDocumentsBtn.disabled = false;

            requestBtn.textContent = "Request";

            if (currentStatus === 2 || currentStatus === 3) {

                // Requested / Submitted: ใช้ action แบบเดียวกัน
                // เปิดหน้าเป็น read only, แสดง Cancel เผื่อผู้ใช้ยกเลิกการแก้ไข, ใช้ Re-request
                // และต้องกดปุ่มดินสอเพื่อยืนยันก่อนแก้ไข
                cancelBtn.style.display = "inline-block";
                requestBtn.textContent = "Re-request";
                editDocumentsBtn.style.display = "inline-flex";

                setReadOnly(!isDocumentEditing);
                requestBtn.disabled = !isDocumentEditing;
                editDocumentsBtn.disabled = isDocumentEditing;

                return;
            }

            if (currentStatus === 4) {

                // Done: read only และไม่มี action ใด ๆ
                cancelBtn.style.display = "none";
                requestBtn.style.display = "none";
                editDocumentsBtn.style.display = "none";

                setReadOnly(true);

                return;
            }

            // New: ใช้งานได้ตามเดิม
            setReadOnly(false);

        }


        /* =========================
           Read Only Function
        ========================= */

        function setReadOnly(isReadOnly) {

            const documentSection =
                document.getElementById("requestedDocumentsSection");

            documentSection
                .querySelectorAll('.document-row')
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    const hasSingleSubtype =
                        row.dataset.singleSubtype === "true";

                    row
                        .querySelectorAll('input[type="checkbox"]')
                        .forEach(item => {

                            if (item.classList.contains('document-type')) {

                                item.disabled = isReadOnly;
                                return;
                            }

                            if (
                                item.classList.contains('document-subtype') &&
                                hasSingleSubtype
                            ) {

                                item.disabled = true;

                            } else {

                                item.disabled =
                                    isReadOnly || !type.checked;

                            }

                        });

                    row
                        .querySelectorAll('select')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                        });

                    row
                        .querySelectorAll('.remark-box')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                            item.readOnly =
                                isReadOnly || !type.checked;

                        });

                });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.disabled = isReadOnly;
            }

            documentSection.classList.toggle(
                "readonly",
                isReadOnly
            );

        }


        /* =========================
           Confirm Edit Documents
        ========================= */

        function confirmEditDocuments() {

            if ((currentStatus !== 2 && currentStatus !== 3) || isDocumentEditing) {
                return;
            }

            const confirmed = confirm(
                "ต้องการแก้ไขรายการขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            isDocumentEditing = true;
            updateStatusUI();

        }


        /* =========================
           Toggle Document Row
        ========================= */

        function toggleDocumentRow(type) {

            const row =
                document.querySelector(
                    `.document-row[data-type="${type}"]`
                );

            const selected =
                row.querySelector('.document-type').checked;

            const subtypes =
                row.querySelectorAll('.document-subtype');

            const reason =
                row.querySelector('select');

            const remark =
                row.querySelector('.remark-box');

            const isReadOnly =
                document
                    .getElementById("requestedDocumentsSection")
                    .classList
                    .contains("readonly");

            row.classList.toggle(
                "disabled",
                !selected
            );

            const hasSingleSubtype =
                row.dataset.singleSubtype === "true";

            subtypes.forEach(item => {

                if (hasSingleSubtype) {

                    item.checked =
                        selected;

                    item.disabled =
                        true;

                } else {

                    item.disabled =
                        !selected || isReadOnly;

                    if (!selected) {
                        item.checked = false;
                    }

                }

            });

            if (reason) {
                reason.disabled =
                    !selected || isReadOnly;
            }

            remark.disabled =
                !selected || isReadOnly;

            remark.readOnly =
                !selected || isReadOnly;

            if (!selected) {

                if (reason) {
                    reason.value = "";
                }
                remark.value = "";

            }

        }


        /* =========================
           New
        ========================= */

        function loadNewData() {

            document.getElementById("appointmentDate").value = "";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";

            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "1 Day";

            document.getElementById("requestCount").textContent =
                "00";

            document.getElementById("submissionCount").textContent =
                "00";

            /* =========================
            New มี Owner
            ========================= */

            "block";

            document.getElementById("owner").textContent =
            "Agent001";


            /* =========================
               New ไม่มี Status Date /
               Status Aging
            ========================= */

            setStatusInfo(
                "",
                "",
                "",
                "",
                false
            );


            clearDocuments();

        }



        /* =========================
           Requested
        ========================= */

        function loadRequestedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Requested มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "00";


            /* =========================
               Request Date /
               Request Aging
            ========================= */

            setStatusInfo(
                "Request Date",
                "Request Aging",
                "15/08/2569 09:35",
                "1 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Submitted
        ========================= */

        function loadSubmittedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Submitted มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Submission Date /
               Submission Aging
            ========================= */

            setStatusInfo(
                "Submission Date",
                "Submission Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Done
        ========================= */

        function loadDoneData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Done มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Complete Date /
               Complete Aging
            ========================= */

            setStatusInfo(
                "Complete Date",
                "Complete Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Status Date / Status Aging
           
           Logic:
           New = ไม่แสดง Card
           Requested / Submitted / Done = แสดง
        ========================= */

        function setStatusInfo(
            dateLabel,
            agingLabel,
            dateValue,
            agingValue,
            showField
        ) {

            const dateItem =
                document.getElementById("statusDateItem");

            const agingItem =
                document.getElementById("statusAgingItem");


            /* =========================
               New
               
               ไม่แสดงทั้ง 2 field
               และไม่มี Card
            ========================= */

            if (showField !== true) {

                dateItem.style.display = "none";
                agingItem.style.display = "none";

                return;

            }


            /* =========================
               Requested /
               Submitted /
               Done
               
               แสดงทั้ง 2 field
            ========================= */

            dateItem.style.display = "block";
            agingItem.style.display = "block";


            /* =========================
               Dynamic Label
            ========================= */

            document.getElementById("statusDateLabel").textContent =
                dateLabel;

            document.getElementById("statusAgingLabel").textContent =
                agingLabel;


            /* =========================
               Dynamic Value
            ========================= */

            document.getElementById("statusDate").textContent =
                dateValue;

            document.getElementById("statusAging").textContent =
                agingValue;

        }



        /* =========================
           Clear Documents
        ========================= */

        function clearDocuments() {

            document
                .querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    type.checked = false;
                    type.disabled = false;

                    row
                        .querySelectorAll('.document-subtype')
                        .forEach(item => {

                            item.checked = false;
                            item.disabled = true;

                        });

                    const reason =
                        row.querySelector('select');

                    if (reason) {
                        reason.value = "";
                        reason.disabled = true;
                    }

                    const remark =
                        row.querySelector('.remark-box');

                    remark.value = "";
                    remark.disabled = true;
                    remark.readOnly = true;

                    row.classList.add('disabled');

                });

        }


        /* =========================
           Validate Documents
        ========================= */

        function validateDocuments() {

            const selectedRows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).filter(row =>
                row.querySelector('.document-type').checked
            );

            if (selectedRows.length === 0) {
                alert("กรุณาเลือกเอกสารอย่างน้อย 1 รายการ");
                return false;
            }

            for (const row of selectedRows) {

                const subtypeChecked =
                    row.querySelectorAll(
                        '.document-subtype:checked'
                    ).length > 0;

                if (!subtypeChecked) {
                    alert("กรุณาเลือก Sub-Type ของเอกสารที่เลือกให้ครบถ้วน");
                    return false;
                }

            }

            return true;

        }


        /* =========================
           Capture / Restore Document Form
        ========================= */

        function captureDocumentFormState() {

            const rows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).map(row => {

                const type = row.dataset.type;
                const documentType = row.querySelector('.document-type');
                const reason = row.querySelector('select');
                const remark = row.querySelector('.remark-box');

                return {
                    type: type,
                    selected: documentType ? documentType.checked : false,
                    subtypes: Array.from(
                        row.querySelectorAll('.document-subtype')
                    ).map(item => ({
                        value: item.value,
                        checked: item.checked
                    })),
                    reason: reason ? reason.value : '',
                    remark: remark ? remark.value : ''
                };

            });

            return {
                rows: rows,
                appointmentDate:
                    document.getElementById("appointmentDate")?.value || ""
            };

        }


        function restoreDocumentFormState(savedState) {

            if (!savedState || !Array.isArray(savedState.rows)) {
                return;
            }

            clearDocuments();

            savedState.rows.forEach(savedRow => {

                const row = document.querySelector(
                    `.document-row[data-type="${savedRow.type}"]`
                );

                if (!row) {
                    return;
                }

                const documentType = row.querySelector('.document-type');

                if (!documentType) {
                    return;
                }

                documentType.checked = savedRow.selected === true;
                toggleDocumentRow(savedRow.type);

                row.querySelectorAll('.document-subtype').forEach(item => {
                    const savedSubtype = savedRow.subtypes.find(
                        subtype => subtype.value === item.value
                    );

                    if (savedSubtype) {
                        item.checked = savedSubtype.checked;
                    }
                });

                const reason = row.querySelector('select');
                if (reason) {
                    reason.value = savedRow.reason || '';
                }

                const remark = row.querySelector('.remark-box');
                if (remark) {
                    remark.value = savedRow.remark || '';
                }

            });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = savedState.appointmentDate || "";
            }

        }


        /* =========================
           Confirm Request / Re-request
        ========================= */

        function confirmRequest() {

            if (currentStatus === 4) {
                return;
            }

            if ((currentStatus === 2 || currentStatus === 3) && !isDocumentEditing) {
                alert("กรุณากดปุ่มดินสอเพื่อแก้ไขรายการก่อน Re-request");
                return;
            }

            if (!validateDocuments()) {
                return;
            }

            const isReRequest = currentStatus === 2 || currentStatus === 3;

            const confirmed = confirm(
                isReRequest
                    ? "ยืนยันการขอเอกสารเพิ่มเติมใหม่ (Re-request) ใช่หรือไม่?"
                    : "ยืนยันการส่งคำขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            alert(
                isReRequest
                    ? "ส่งคำขอเอกสารเพิ่มเติมใหม่เรียบร้อย"
                    : "ส่งคำขอเรียบร้อย"
            );

            // เก็บค่าที่ user กรอก/แก้ล่าสุดก่อนเปลี่ยน status
            const savedDocumentState = captureDocumentFormState();

            if (isReRequest) {

                isDocumentEditing = false;

                if (currentStatus === 3) {

                    // Submitted -> Re-request -> ถอยกลับเป็น Requested
                    setStatus(2);

                    // setStatus(2) จะโหลดข้อมูล Requested ตัวอย่าง
                    // จึง restore ค่าที่เพิ่งแก้กลับเข้า card
                    restoreDocumentFormState(savedDocumentState);
                    setReadOnly(true);
                    updateStatusUI();

                } else {

                    // Requested -> Re-request -> ยังอยู่ Requested
                    restoreDocumentFormState(savedDocumentState);
                    updateStatusUI();

                }

            } else if (currentStatus === 1) {

                // New -> Request -> เปลี่ยนเป็น Requested
                // setStatus(2) จะอัปเดต status bar, sidebar, Request Count
                // และเปลี่ยน action เป็น flow ของ Requested
                setStatus(2);

                // คืนค่ารายการเอกสารที่ user เพิ่ง Request
                restoreDocumentFormState(savedDocumentState);

                // Requested ต้องเปิดมาเป็น read only
                isDocumentEditing = false;
                setReadOnly(true);
                updateStatusUI();
            }

        }


        /* =========================
           Reset Form
        ========================= */

        function resetForm() {

            // Requested / Submitted:
            // Cancel = ยกเลิกการแก้ไข และคืนข้อมูลเดิมของ status นั้น
            if (currentStatus === 2 || currentStatus === 3) {

                isDocumentEditing = false;

                if (currentStatus === 2) {
                    loadRequestedData();
                } else {
                    loadSubmittedData();
                }

                updateStatusUI();
                return;
            }

            // New: clear form และ Appointment Date
            clearDocuments();

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = "";
            }

        }


        /* =========================
           Default Status
           New
        ========================= */

        setStatus(2);

    

    // Keep original inline HTML event handlers working from the global scope.
    window.captureDocumentFormState = captureDocumentFormState;
    window.clearDocuments = clearDocuments;
    window.confirmEditDocuments = confirmEditDocuments;
    window.confirmRequest = confirmRequest;
    window.loadDoneData = loadDoneData;
    window.loadNewData = loadNewData;
    window.loadRequestedData = loadRequestedData;
    window.loadSubmittedData = loadSubmittedData;
    window.openTab = openTab;
    window.resetForm = resetForm;
    window.restoreDocumentFormState = restoreDocumentFormState;
    window.setReadOnly = setReadOnly;
    window.setStatus = setStatus;
    window.setStatusInfo = setStatusInfo;
    window.toggleDocumentRow = toggleDocumentRow;
    window.updateStatusUI = updateStatusUI;
    window.validateDocuments = validateDocuments;
})();


/* =========================================================
   PAGE: case-submitted.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'case-submitted') {
        return;
    }




        /* =========================
           Tab Function
        ========================= */

        function openTab(tabId, btn) {

            document
                .querySelectorAll('.tab-content')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .querySelectorAll('.tab-btn')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .getElementById(tabId)
                .classList.add('active');


            btn.classList.add('active');

        }



        let currentStatus = 1;
        let isDocumentEditing = false;


        /* =========================
           Status Function
        ========================= */

        function setStatus(status) {

            currentStatus = status;
            isDocumentEditing = false;

            const steps =
                document.querySelectorAll('.status-step');

            const lines =
                document.querySelectorAll('.status-line');


            /* =========================
               Reset Status Bar
            ========================= */

            steps.forEach(step => {

                step.classList.remove('active');
                step.classList.remove('completed');

            });


            lines.forEach(line => {

                line.classList.remove('completed');

            });



            /* =========================
               Update Status Bar
            ========================= */

            steps.forEach((step, index) => {

                const stepNumber = index + 1;


                if (stepNumber < status) {

                    step.classList.add('completed');

                }


                if (stepNumber === status) {

                    step.classList.add('active');

                }

            });



            /* =========================
               Update Status Lines
            ========================= */

            lines.forEach((line, index) => {

                if (index < status - 1) {

                    line.classList.add('completed');

                }

            });



            /* =========================
               Update Sidebar
            ========================= */

            const menuItems = [

                'menu-new',
                'menu-requested',
                'menu-submitted',
                'menu-done'

            ];


            menuItems.forEach(id => {

                document
                    .getElementById(id)
                    .classList.remove('active');

            });


            document
                .getElementById(menuItems[status - 1])
                .classList.add('active');



            /* =========================
               Load Data
            ========================= */

            if (status === 1) {

                loadNewData();

            }


            if (status === 2) {

                loadRequestedData();

            }


            if (status === 3) {

                loadSubmittedData();

            }


            if (status === 4) {

                loadDoneData();

            }


            /* =========================
               Status UI / Read Only
            ========================= */

            updateStatusUI();

        }



        /* =========================
           Status UI
        ========================= */

        function updateStatusUI() {

            const cancelBtn =
                document.getElementById("cancelBtn");

            const requestBtn =
                document.getElementById("requestBtn");

            const editDocumentsBtn =
                document.getElementById("editDocumentsBtn");

            cancelBtn.style.display = "inline-block";
            requestBtn.style.display = "inline-block";
            editDocumentsBtn.style.display = "none";

            cancelBtn.disabled = false;
            requestBtn.disabled = false;
            editDocumentsBtn.disabled = false;

            requestBtn.textContent = "Request";

            if (currentStatus === 2 || currentStatus === 3) {

                // Requested / Submitted: ใช้ action แบบเดียวกัน
                // เปิดหน้าเป็น read only, แสดง Cancel เผื่อผู้ใช้ยกเลิกการแก้ไข, ใช้ Re-request
                // และต้องกดปุ่มดินสอเพื่อยืนยันก่อนแก้ไข
                cancelBtn.style.display = "inline-block";
                requestBtn.textContent = "Re-request";
                editDocumentsBtn.style.display = "inline-flex";

                setReadOnly(!isDocumentEditing);
                requestBtn.disabled = !isDocumentEditing;
                editDocumentsBtn.disabled = isDocumentEditing;

                return;
            }

            if (currentStatus === 4) {

                // Done: read only และไม่มี action ใด ๆ
                cancelBtn.style.display = "none";
                requestBtn.style.display = "none";
                editDocumentsBtn.style.display = "none";

                setReadOnly(true);

                return;
            }

            // New: ใช้งานได้ตามเดิม
            setReadOnly(false);

        }


        /* =========================
           Read Only Function
        ========================= */

        function setReadOnly(isReadOnly) {

            const documentSection =
                document.getElementById("requestedDocumentsSection");

            documentSection
                .querySelectorAll('.document-row')
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    const hasSingleSubtype =
                        row.dataset.singleSubtype === "true";

                    row
                        .querySelectorAll('input[type="checkbox"]')
                        .forEach(item => {

                            if (item.classList.contains('document-type')) {

                                item.disabled = isReadOnly;
                                return;
                            }

                            if (
                                item.classList.contains('document-subtype') &&
                                hasSingleSubtype
                            ) {

                                item.disabled = true;

                            } else {

                                item.disabled =
                                    isReadOnly || !type.checked;

                            }

                        });

                    row
                        .querySelectorAll('select')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                        });

                    row
                        .querySelectorAll('.remark-box')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                            item.readOnly =
                                isReadOnly || !type.checked;

                        });

                });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.disabled = isReadOnly;
            }

            documentSection.classList.toggle(
                "readonly",
                isReadOnly
            );

        }


        /* =========================
           Confirm Edit Documents
        ========================= */

        function confirmEditDocuments() {

            if ((currentStatus !== 2 && currentStatus !== 3) || isDocumentEditing) {
                return;
            }

            const confirmed = confirm(
                "ต้องการแก้ไขรายการขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            isDocumentEditing = true;
            updateStatusUI();

        }


        /* =========================
           Toggle Document Row
        ========================= */

        function toggleDocumentRow(type) {

            const row =
                document.querySelector(
                    `.document-row[data-type="${type}"]`
                );

            const selected =
                row.querySelector('.document-type').checked;

            const subtypes =
                row.querySelectorAll('.document-subtype');

            const reason =
                row.querySelector('select');

            const remark =
                row.querySelector('.remark-box');

            const isReadOnly =
                document
                    .getElementById("requestedDocumentsSection")
                    .classList
                    .contains("readonly");

            row.classList.toggle(
                "disabled",
                !selected
            );

            const hasSingleSubtype =
                row.dataset.singleSubtype === "true";

            subtypes.forEach(item => {

                if (hasSingleSubtype) {

                    item.checked =
                        selected;

                    item.disabled =
                        true;

                } else {

                    item.disabled =
                        !selected || isReadOnly;

                    if (!selected) {
                        item.checked = false;
                    }

                }

            });

            if (reason) {
                reason.disabled =
                    !selected || isReadOnly;
            }

            remark.disabled =
                !selected || isReadOnly;

            remark.readOnly =
                !selected || isReadOnly;

            if (!selected) {

                if (reason) {
                    reason.value = "";
                }
                remark.value = "";

            }

        }


        /* =========================
           New
        ========================= */

        function loadNewData() {

            document.getElementById("appointmentDate").value = "";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";

            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "1 Day";

            document.getElementById("requestCount").textContent =
                "00";

            document.getElementById("submissionCount").textContent =
                "00";

            /* =========================
            New มี Owner
            ========================= */

            "block";

            document.getElementById("owner").textContent =
            "Agent001";


            /* =========================
               New ไม่มี Status Date /
               Status Aging
            ========================= */

            setStatusInfo(
                "",
                "",
                "",
                "",
                false
            );


            clearDocuments();

        }



        /* =========================
           Requested
        ========================= */

        function loadRequestedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Requested มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "00";


            /* =========================
               Request Date /
               Request Aging
            ========================= */

            setStatusInfo(
                "Request Date",
                "Request Aging",
                "15/08/2569 09:35",
                "1 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Submitted
        ========================= */

        function loadSubmittedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Submitted มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Submission Date /
               Submission Aging
            ========================= */

            setStatusInfo(
                "Submission Date",
                "Submission Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Done
        ========================= */

        function loadDoneData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Done มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Complete Date /
               Complete Aging
            ========================= */

            setStatusInfo(
                "Complete Date",
                "Complete Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Status Date / Status Aging
           
           Logic:
           New = ไม่แสดง Card
           Requested / Submitted / Done = แสดง
        ========================= */

        function setStatusInfo(
            dateLabel,
            agingLabel,
            dateValue,
            agingValue,
            showField
        ) {

            const dateItem =
                document.getElementById("statusDateItem");

            const agingItem =
                document.getElementById("statusAgingItem");


            /* =========================
               New
               
               ไม่แสดงทั้ง 2 field
               และไม่มี Card
            ========================= */

            if (showField !== true) {

                dateItem.style.display = "none";
                agingItem.style.display = "none";

                return;

            }


            /* =========================
               Requested /
               Submitted /
               Done
               
               แสดงทั้ง 2 field
            ========================= */

            dateItem.style.display = "block";
            agingItem.style.display = "block";


            /* =========================
               Dynamic Label
            ========================= */

            document.getElementById("statusDateLabel").textContent =
                dateLabel;

            document.getElementById("statusAgingLabel").textContent =
                agingLabel;


            /* =========================
               Dynamic Value
            ========================= */

            document.getElementById("statusDate").textContent =
                dateValue;

            document.getElementById("statusAging").textContent =
                agingValue;

        }



        /* =========================
           Clear Documents
        ========================= */

        function clearDocuments() {

            document
                .querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    type.checked = false;
                    type.disabled = false;

                    row
                        .querySelectorAll('.document-subtype')
                        .forEach(item => {

                            item.checked = false;
                            item.disabled = true;

                        });

                    const reason =
                        row.querySelector('select');

                    if (reason) {
                        reason.value = "";
                        reason.disabled = true;
                    }

                    const remark =
                        row.querySelector('.remark-box');

                    remark.value = "";
                    remark.disabled = true;
                    remark.readOnly = true;

                    row.classList.add('disabled');

                });

        }


        /* =========================
           Validate Documents
        ========================= */

        function validateDocuments() {

            const selectedRows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).filter(row =>
                row.querySelector('.document-type').checked
            );

            if (selectedRows.length === 0) {
                alert("กรุณาเลือกเอกสารอย่างน้อย 1 รายการ");
                return false;
            }

            for (const row of selectedRows) {

                const subtypeChecked =
                    row.querySelectorAll(
                        '.document-subtype:checked'
                    ).length > 0;

                if (!subtypeChecked) {
                    alert("กรุณาเลือก Sub-Type ของเอกสารที่เลือกให้ครบถ้วน");
                    return false;
                }

            }

            return true;

        }


        /* =========================
           Capture / Restore Document Form
        ========================= */

        function captureDocumentFormState() {

            const rows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).map(row => {

                const type = row.dataset.type;
                const documentType = row.querySelector('.document-type');
                const reason = row.querySelector('select');
                const remark = row.querySelector('.remark-box');

                return {
                    type: type,
                    selected: documentType ? documentType.checked : false,
                    subtypes: Array.from(
                        row.querySelectorAll('.document-subtype')
                    ).map(item => ({
                        value: item.value,
                        checked: item.checked
                    })),
                    reason: reason ? reason.value : '',
                    remark: remark ? remark.value : ''
                };

            });

            return {
                rows: rows,
                appointmentDate:
                    document.getElementById("appointmentDate")?.value || ""
            };

        }


        function restoreDocumentFormState(savedState) {

            if (!savedState || !Array.isArray(savedState.rows)) {
                return;
            }

            clearDocuments();

            savedState.rows.forEach(savedRow => {

                const row = document.querySelector(
                    `.document-row[data-type="${savedRow.type}"]`
                );

                if (!row) {
                    return;
                }

                const documentType = row.querySelector('.document-type');

                if (!documentType) {
                    return;
                }

                documentType.checked = savedRow.selected === true;
                toggleDocumentRow(savedRow.type);

                row.querySelectorAll('.document-subtype').forEach(item => {
                    const savedSubtype = savedRow.subtypes.find(
                        subtype => subtype.value === item.value
                    );

                    if (savedSubtype) {
                        item.checked = savedSubtype.checked;
                    }
                });

                const reason = row.querySelector('select');
                if (reason) {
                    reason.value = savedRow.reason || '';
                }

                const remark = row.querySelector('.remark-box');
                if (remark) {
                    remark.value = savedRow.remark || '';
                }

            });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = savedState.appointmentDate || "";
            }

        }


        /* =========================
           Confirm Request / Re-request
        ========================= */

        function confirmRequest() {

            if (currentStatus === 4) {
                return;
            }

            if ((currentStatus === 2 || currentStatus === 3) && !isDocumentEditing) {
                alert("กรุณากดปุ่มดินสอเพื่อแก้ไขรายการก่อน Re-request");
                return;
            }

            if (!validateDocuments()) {
                return;
            }

            const isReRequest = currentStatus === 2 || currentStatus === 3;

            const confirmed = confirm(
                isReRequest
                    ? "ยืนยันการขอเอกสารเพิ่มเติมใหม่ (Re-request) ใช่หรือไม่?"
                    : "ยืนยันการส่งคำขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            alert(
                isReRequest
                    ? "ส่งคำขอเอกสารเพิ่มเติมใหม่เรียบร้อย"
                    : "ส่งคำขอเรียบร้อย"
            );

            // เก็บค่าที่ user กรอก/แก้ล่าสุดก่อนเปลี่ยน status
            const savedDocumentState = captureDocumentFormState();

            if (isReRequest) {

                isDocumentEditing = false;

                if (currentStatus === 3) {

                    // Submitted -> Re-request -> ถอยกลับเป็น Requested
                    setStatus(2);

                    // setStatus(2) จะโหลดข้อมูล Requested ตัวอย่าง
                    // จึง restore ค่าที่เพิ่งแก้กลับเข้า card
                    restoreDocumentFormState(savedDocumentState);
                    setReadOnly(true);
                    updateStatusUI();

                } else {

                    // Requested -> Re-request -> ยังอยู่ Requested
                    restoreDocumentFormState(savedDocumentState);
                    updateStatusUI();

                }

            } else if (currentStatus === 1) {

                // New -> Request -> เปลี่ยนเป็น Requested
                // setStatus(2) จะอัปเดต status bar, sidebar, Request Count
                // และเปลี่ยน action เป็น flow ของ Requested
                setStatus(2);

                // คืนค่ารายการเอกสารที่ user เพิ่ง Request
                restoreDocumentFormState(savedDocumentState);

                // Requested ต้องเปิดมาเป็น read only
                isDocumentEditing = false;
                setReadOnly(true);
                updateStatusUI();
            }

        }


        /* =========================
           Reset Form
        ========================= */

        function resetForm() {

            // Requested / Submitted:
            // Cancel = ยกเลิกการแก้ไข และคืนข้อมูลเดิมของ status นั้น
            if (currentStatus === 2 || currentStatus === 3) {

                isDocumentEditing = false;

                if (currentStatus === 2) {
                    loadRequestedData();
                } else {
                    loadSubmittedData();
                }

                updateStatusUI();
                return;
            }

            // New: clear form และ Appointment Date
            clearDocuments();

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = "";
            }

        }


        /* =========================
           Default Status
           New
        ========================= */

        setStatus(3);

    

    // Keep original inline HTML event handlers working from the global scope.
    window.captureDocumentFormState = captureDocumentFormState;
    window.clearDocuments = clearDocuments;
    window.confirmEditDocuments = confirmEditDocuments;
    window.confirmRequest = confirmRequest;
    window.loadDoneData = loadDoneData;
    window.loadNewData = loadNewData;
    window.loadRequestedData = loadRequestedData;
    window.loadSubmittedData = loadSubmittedData;
    window.openTab = openTab;
    window.resetForm = resetForm;
    window.restoreDocumentFormState = restoreDocumentFormState;
    window.setReadOnly = setReadOnly;
    window.setStatus = setStatus;
    window.setStatusInfo = setStatusInfo;
    window.toggleDocumentRow = toggleDocumentRow;
    window.updateStatusUI = updateStatusUI;
    window.validateDocuments = validateDocuments;
})();


/* =========================================================
   PAGE: case-done.html
   Original JavaScript is isolated to this page.
   ========================================================= */
(function () {
    if (!document.body || document.body.dataset.page !== 'case-done') {
        return;
    }




        /* =========================
           Tab Function
        ========================= */

        function openTab(tabId, btn) {

            document
                .querySelectorAll('.tab-content')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .querySelectorAll('.tab-btn')
                .forEach(x => {

                    x.classList.remove('active');

                });


            document
                .getElementById(tabId)
                .classList.add('active');


            btn.classList.add('active');

        }



        let currentStatus = 1;
        let isDocumentEditing = false;


        /* =========================
           Status Function
        ========================= */

        function setStatus(status) {

            currentStatus = status;
            isDocumentEditing = false;

            const steps =
                document.querySelectorAll('.status-step');

            const lines =
                document.querySelectorAll('.status-line');


            /* =========================
               Reset Status Bar
            ========================= */

            steps.forEach(step => {

                step.classList.remove('active');
                step.classList.remove('completed');

            });


            lines.forEach(line => {

                line.classList.remove('completed');

            });



            /* =========================
               Update Status Bar
            ========================= */

            steps.forEach((step, index) => {

                const stepNumber = index + 1;


                if (stepNumber < status) {

                    step.classList.add('completed');

                }


                if (stepNumber === status) {

                    step.classList.add('active');

                }

            });



            /* =========================
               Update Status Lines
            ========================= */

            lines.forEach((line, index) => {

                if (index < status - 1) {

                    line.classList.add('completed');

                }

            });



            /* =========================
               Update Sidebar
            ========================= */

            const menuItems = [

                'menu-new',
                'menu-requested',
                'menu-submitted',
                'menu-done'

            ];


            menuItems.forEach(id => {

                document
                    .getElementById(id)
                    .classList.remove('active');

            });


            document
                .getElementById(menuItems[status - 1])
                .classList.add('active');



            /* =========================
               Load Data
            ========================= */

            if (status === 1) {

                loadNewData();

            }


            if (status === 2) {

                loadRequestedData();

            }


            if (status === 3) {

                loadSubmittedData();

            }


            if (status === 4) {

                loadDoneData();

            }


            /* =========================
               Status UI / Read Only
            ========================= */

            updateStatusUI();

        }



        /* =========================
           Status UI
        ========================= */

        function updateStatusUI() {

            const cancelBtn =
                document.getElementById("cancelBtn");

            const requestBtn =
                document.getElementById("requestBtn");

            const editDocumentsBtn =
                document.getElementById("editDocumentsBtn");

            cancelBtn.style.display = "inline-block";
            requestBtn.style.display = "inline-block";
            editDocumentsBtn.style.display = "none";

            cancelBtn.disabled = false;
            requestBtn.disabled = false;
            editDocumentsBtn.disabled = false;

            requestBtn.textContent = "Request";

            if (currentStatus === 2 || currentStatus === 3) {

                // Requested / Submitted: ใช้ action แบบเดียวกัน
                // เปิดหน้าเป็น read only, แสดง Cancel เผื่อผู้ใช้ยกเลิกการแก้ไข, ใช้ Re-request
                // และต้องกดปุ่มดินสอเพื่อยืนยันก่อนแก้ไข
                cancelBtn.style.display = "inline-block";
                requestBtn.textContent = "Re-request";
                editDocumentsBtn.style.display = "inline-flex";

                setReadOnly(!isDocumentEditing);
                requestBtn.disabled = !isDocumentEditing;
                editDocumentsBtn.disabled = isDocumentEditing;

                return;
            }

            if (currentStatus === 4) {

                // Done: read only และไม่มี action ใด ๆ
                cancelBtn.style.display = "none";
                requestBtn.style.display = "none";
                editDocumentsBtn.style.display = "none";

                setReadOnly(true);

                return;
            }

            // New: ใช้งานได้ตามเดิม
            setReadOnly(false);

        }


        /* =========================
           Read Only Function
        ========================= */

        function setReadOnly(isReadOnly) {

            const documentSection =
                document.getElementById("requestedDocumentsSection");

            documentSection
                .querySelectorAll('.document-row')
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    const hasSingleSubtype =
                        row.dataset.singleSubtype === "true";

                    row
                        .querySelectorAll('input[type="checkbox"]')
                        .forEach(item => {

                            if (item.classList.contains('document-type')) {

                                item.disabled = isReadOnly;
                                return;
                            }

                            if (
                                item.classList.contains('document-subtype') &&
                                hasSingleSubtype
                            ) {

                                item.disabled = true;

                            } else {

                                item.disabled =
                                    isReadOnly || !type.checked;

                            }

                        });

                    row
                        .querySelectorAll('select')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                        });

                    row
                        .querySelectorAll('.remark-box')
                        .forEach(item => {

                            item.disabled =
                                isReadOnly || !type.checked;

                            item.readOnly =
                                isReadOnly || !type.checked;

                        });

                });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.disabled = isReadOnly;
            }

            documentSection.classList.toggle(
                "readonly",
                isReadOnly
            );

        }


        /* =========================
           Confirm Edit Documents
        ========================= */

        function confirmEditDocuments() {

            if ((currentStatus !== 2 && currentStatus !== 3) || isDocumentEditing) {
                return;
            }

            const confirmed = confirm(
                "ต้องการแก้ไขรายการขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            isDocumentEditing = true;
            updateStatusUI();

        }


        /* =========================
           Toggle Document Row
        ========================= */

        function toggleDocumentRow(type) {

            const row =
                document.querySelector(
                    `.document-row[data-type="${type}"]`
                );

            const selected =
                row.querySelector('.document-type').checked;

            const subtypes =
                row.querySelectorAll('.document-subtype');

            const reason =
                row.querySelector('select');

            const remark =
                row.querySelector('.remark-box');

            const isReadOnly =
                document
                    .getElementById("requestedDocumentsSection")
                    .classList
                    .contains("readonly");

            row.classList.toggle(
                "disabled",
                !selected
            );

            const hasSingleSubtype =
                row.dataset.singleSubtype === "true";

            subtypes.forEach(item => {

                if (hasSingleSubtype) {

                    item.checked =
                        selected;

                    item.disabled =
                        true;

                } else {

                    item.disabled =
                        !selected || isReadOnly;

                    if (!selected) {
                        item.checked = false;
                    }

                }

            });

            if (reason) {
                reason.disabled =
                    !selected || isReadOnly;
            }

            remark.disabled =
                !selected || isReadOnly;

            remark.readOnly =
                !selected || isReadOnly;

            if (!selected) {

                if (reason) {
                    reason.value = "";
                }
                remark.value = "";

            }

        }


        /* =========================
           New
        ========================= */

        function loadNewData() {

            document.getElementById("appointmentDate").value = "";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";

            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "1 Day";

            document.getElementById("requestCount").textContent =
                "00";

            document.getElementById("submissionCount").textContent =
                "00";

            /* =========================
            New มี Owner
            ========================= */

            "block";

            document.getElementById("owner").textContent =
            "Agent001";


            /* =========================
               New ไม่มี Status Date /
               Status Aging
            ========================= */

            setStatusInfo(
                "",
                "",
                "",
                "",
                false
            );


            clearDocuments();

        }



        /* =========================
           Requested
        ========================= */

        function loadRequestedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Requested มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "00";


            /* =========================
               Request Date /
               Request Aging
            ========================= */

            setStatusInfo(
                "Request Date",
                "Request Aging",
                "15/08/2569 09:35",
                "1 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Submitted
        ========================= */

        function loadSubmittedData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Submitted มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Submission Date /
               Submission Aging
            ========================= */

            setStatusInfo(
                "Submission Date",
                "Submission Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Done
        ========================= */

        function loadDoneData() {

            document.getElementById("appointmentDate").value = "2026-08-25";

            document.getElementById("registerDate").textContent =
                "14/08/2569 12:04";

            document.getElementById("idCard").textContent =
                "300000000x";

            document.getElementById("customerName").textContent =
                "xxxxx xxxxx";

            document.getElementById("phoneNumber").textContent =
                "xxx-xxx-xxxx";


            /* =========================
               Done มี Owner
            ========================= */

            document.getElementById("ownerItem").style.display =
                "block";

            document.getElementById("owner").textContent =
                "Agent001";


            document.getElementById("holdDate").textContent =
                "15/08/2569 09:35";

            document.getElementById("aging").textContent =
                "2 Days";

            document.getElementById("requestCount").textContent =
                "01";

            document.getElementById("submissionCount").textContent =
                "01";


            /* =========================
               Complete Date /
               Complete Aging
            ========================= */

            setStatusInfo(
                "Complete Date",
                "Complete Aging",
                "16/08/2569 18:08",
                "0 Day",
                true
            );


            clearDocuments();


            document.getElementById("doc_statement").checked =
                true;

            toggleDocumentRow("statement");

            document.getElementById("reason_statement").value =
                "unclear";

            document.querySelector(
                '[name="subtype_statement"]'
            ).checked = true;

            document.getElementById("remark_statement").value =
                "เอกสารไม่ชัดเจน";

            document.getElementById("doc_payslip").checked =
                true;

            toggleDocumentRow("payslip");

            document.getElementById("reason_payslip").value =
                "incomplete";

            document.querySelector(
                '[name="subtype_payslip"]'
            ).checked = true;

            document.getElementById("remark_payslip").value =
                "เอกสารไม่ครบถ้วน";

        }



        /* =========================
           Status Date / Status Aging
           
           Logic:
           New = ไม่แสดง Card
           Requested / Submitted / Done = แสดง
        ========================= */

        function setStatusInfo(
            dateLabel,
            agingLabel,
            dateValue,
            agingValue,
            showField
        ) {

            const dateItem =
                document.getElementById("statusDateItem");

            const agingItem =
                document.getElementById("statusAgingItem");


            /* =========================
               New
               
               ไม่แสดงทั้ง 2 field
               และไม่มี Card
            ========================= */

            if (showField !== true) {

                dateItem.style.display = "none";
                agingItem.style.display = "none";

                return;

            }


            /* =========================
               Requested /
               Submitted /
               Done
               
               แสดงทั้ง 2 field
            ========================= */

            dateItem.style.display = "block";
            agingItem.style.display = "block";


            /* =========================
               Dynamic Label
            ========================= */

            document.getElementById("statusDateLabel").textContent =
                dateLabel;

            document.getElementById("statusAgingLabel").textContent =
                agingLabel;


            /* =========================
               Dynamic Value
            ========================= */

            document.getElementById("statusDate").textContent =
                dateValue;

            document.getElementById("statusAging").textContent =
                agingValue;

        }



        /* =========================
           Clear Documents
        ========================= */

        function clearDocuments() {

            document
                .querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
                .forEach(row => {

                    const type =
                        row.querySelector('.document-type');

                    type.checked = false;
                    type.disabled = false;

                    row
                        .querySelectorAll('.document-subtype')
                        .forEach(item => {

                            item.checked = false;
                            item.disabled = true;

                        });

                    const reason =
                        row.querySelector('select');

                    if (reason) {
                        reason.value = "";
                        reason.disabled = true;
                    }

                    const remark =
                        row.querySelector('.remark-box');

                    remark.value = "";
                    remark.disabled = true;
                    remark.readOnly = true;

                    row.classList.add('disabled');

                });

        }


        /* =========================
           Validate Documents
        ========================= */

        function validateDocuments() {

            const selectedRows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).filter(row =>
                row.querySelector('.document-type').checked
            );

            if (selectedRows.length === 0) {
                alert("กรุณาเลือกเอกสารอย่างน้อย 1 รายการ");
                return false;
            }

            for (const row of selectedRows) {

                const subtypeChecked =
                    row.querySelectorAll(
                        '.document-subtype:checked'
                    ).length > 0;

                if (!subtypeChecked) {
                    alert("กรุณาเลือก Sub-Type ของเอกสารที่เลือกให้ครบถ้วน");
                    return false;
                }

            }

            return true;

        }


        /* =========================
           Capture / Restore Document Form
        ========================= */

        function captureDocumentFormState() {

            const rows = Array.from(
                document.querySelectorAll(
                    '#requestedDocumentsSection .document-row'
                )
            ).map(row => {

                const type = row.dataset.type;
                const documentType = row.querySelector('.document-type');
                const reason = row.querySelector('select');
                const remark = row.querySelector('.remark-box');

                return {
                    type: type,
                    selected: documentType ? documentType.checked : false,
                    subtypes: Array.from(
                        row.querySelectorAll('.document-subtype')
                    ).map(item => ({
                        value: item.value,
                        checked: item.checked
                    })),
                    reason: reason ? reason.value : '',
                    remark: remark ? remark.value : ''
                };

            });

            return {
                rows: rows,
                appointmentDate:
                    document.getElementById("appointmentDate")?.value || ""
            };

        }


        function restoreDocumentFormState(savedState) {

            if (!savedState || !Array.isArray(savedState.rows)) {
                return;
            }

            clearDocuments();

            savedState.rows.forEach(savedRow => {

                const row = document.querySelector(
                    `.document-row[data-type="${savedRow.type}"]`
                );

                if (!row) {
                    return;
                }

                const documentType = row.querySelector('.document-type');

                if (!documentType) {
                    return;
                }

                documentType.checked = savedRow.selected === true;
                toggleDocumentRow(savedRow.type);

                row.querySelectorAll('.document-subtype').forEach(item => {
                    const savedSubtype = savedRow.subtypes.find(
                        subtype => subtype.value === item.value
                    );

                    if (savedSubtype) {
                        item.checked = savedSubtype.checked;
                    }
                });

                const reason = row.querySelector('select');
                if (reason) {
                    reason.value = savedRow.reason || '';
                }

                const remark = row.querySelector('.remark-box');
                if (remark) {
                    remark.value = savedRow.remark || '';
                }

            });

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = savedState.appointmentDate || "";
            }

        }


        /* =========================
           Confirm Request / Re-request
        ========================= */

        function confirmRequest() {

            if (currentStatus === 4) {
                return;
            }

            if ((currentStatus === 2 || currentStatus === 3) && !isDocumentEditing) {
                alert("กรุณากดปุ่มดินสอเพื่อแก้ไขรายการก่อน Re-request");
                return;
            }

            if (!validateDocuments()) {
                return;
            }

            const isReRequest = currentStatus === 2 || currentStatus === 3;

            const confirmed = confirm(
                isReRequest
                    ? "ยืนยันการขอเอกสารเพิ่มเติมใหม่ (Re-request) ใช่หรือไม่?"
                    : "ยืนยันการส่งคำขอเอกสารเพิ่มเติมใช่หรือไม่?"
            );

            if (!confirmed) {
                return;
            }

            alert(
                isReRequest
                    ? "ส่งคำขอเอกสารเพิ่มเติมใหม่เรียบร้อย"
                    : "ส่งคำขอเรียบร้อย"
            );

            // เก็บค่าที่ user กรอก/แก้ล่าสุดก่อนเปลี่ยน status
            const savedDocumentState = captureDocumentFormState();

            if (isReRequest) {

                isDocumentEditing = false;

                if (currentStatus === 3) {

                    // Submitted -> Re-request -> ถอยกลับเป็น Requested
                    setStatus(2);

                    // setStatus(2) จะโหลดข้อมูล Requested ตัวอย่าง
                    // จึง restore ค่าที่เพิ่งแก้กลับเข้า card
                    restoreDocumentFormState(savedDocumentState);
                    setReadOnly(true);
                    updateStatusUI();

                } else {

                    // Requested -> Re-request -> ยังอยู่ Requested
                    restoreDocumentFormState(savedDocumentState);
                    updateStatusUI();

                }

            } else if (currentStatus === 1) {

                // New -> Request -> เปลี่ยนเป็น Requested
                // setStatus(2) จะอัปเดต status bar, sidebar, Request Count
                // และเปลี่ยน action เป็น flow ของ Requested
                setStatus(2);

                // คืนค่ารายการเอกสารที่ user เพิ่ง Request
                restoreDocumentFormState(savedDocumentState);

                // Requested ต้องเปิดมาเป็น read only
                isDocumentEditing = false;
                setReadOnly(true);
                updateStatusUI();
            }

        }


        /* =========================
           Reset Form
        ========================= */

        function resetForm() {

            // Requested / Submitted:
            // Cancel = ยกเลิกการแก้ไข และคืนข้อมูลเดิมของ status นั้น
            if (currentStatus === 2 || currentStatus === 3) {

                isDocumentEditing = false;

                if (currentStatus === 2) {
                    loadRequestedData();
                } else {
                    loadSubmittedData();
                }

                updateStatusUI();
                return;
            }

            // New: clear form และ Appointment Date
            clearDocuments();

            const appointmentDate =
                document.getElementById("appointmentDate");

            if (appointmentDate) {
                appointmentDate.value = "";
            }

        }


        /* =========================
           Default Status
           New
        ========================= */

        setStatus(4);

    

    // Keep original inline HTML event handlers working from the global scope.
    window.captureDocumentFormState = captureDocumentFormState;
    window.clearDocuments = clearDocuments;
    window.confirmEditDocuments = confirmEditDocuments;
    window.confirmRequest = confirmRequest;
    window.loadDoneData = loadDoneData;
    window.loadNewData = loadNewData;
    window.loadRequestedData = loadRequestedData;
    window.loadSubmittedData = loadSubmittedData;
    window.openTab = openTab;
    window.resetForm = resetForm;
    window.restoreDocumentFormState = restoreDocumentFormState;
    window.setReadOnly = setReadOnly;
    window.setStatus = setStatus;
    window.setStatusInfo = setStatusInfo;
    window.toggleDocumentRow = toggleDocumentRow;
    window.updateStatusUI = updateStatusUI;
    window.validateDocuments = validateDocuments;
})();
